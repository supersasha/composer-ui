import { ChildProcessWithoutNullStreams } from 'child_process';
import { spawn } from 'node:child_process';
import { EventEmitter } from 'node:events';
import { Orchestra as OrchestraSpec } from '../json-types/orchestra';
import { Orchestra } from './composer/orchestra';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Composition } from './composer/composition';
import { Bar } from './composer/sequencer';

export type CsoundStatus =
  | 'stopped'
  | 'starting'
  | 'running'
  | 'stopping'
  | 'error';

type ExitInfo = {
  code: number | null;
  signal: NodeJS.Signals | null;
};

export class CsoundManager extends EventEmitter {
  private child: ChildProcessWithoutNullStreams | null = null;
  private closePromise: Promise<ExitInfo> | null = null;

  private status: CsoundStatus = 'stopped';
  private stopping = false;
  private hadError = false;

  getStatus() {
    return this.status;
  }

  async start(spec: OrchestraSpec) {
    console.log('Start with spec:', JSON.stringify(spec, null, 2));
    if (this.child) {
      //throw new Error('Csound is already running');
      await this.stop();
    }

    this.stopping = false;
    this.hadError = false;

    this.setStatus('starting');

    const orc = Orchestra.from(spec);
    if (spec.composition) {
      const comp = new Composition();
      for (const vr of spec.composition.variations) {
        const bars = Array.from<Bar, Bar>({length: vr.bars}, () => ({}));
        bars[0] = {
          $start: vr.notes.map((n) => n.start),
          $dur: vr.notes.map((n) => n.len),
          $note: vr.notes.map((n) => n.midiKey),
          $vel: vr.notes.map((_) => 1), // TODO
        };
        comp.addVariation(vr.name, vr.inst, { bars });
      }
      for (const step of spec.composition.steps) {
        for (const change of step.changes) {
          if (change.type === 'play') {
            comp.vrn(change.instance, change.variation!);
          } else {
            comp.rm(change.instance);
          }
        }
        comp.end(step.cycles);
      }
      orc.recordComposition(comp, 0);
    }
    const csd = orc.generate();

    const path = join(process.cwd(), '/tmp.csd');
    writeFileSync(path, csd);

    this.child = spawn('csound', [path]);

    this.child.stdin.write(csd);
    this.child.stdin.end();

    this.closePromise = this.listenForClose();

    this.child.stdout.on('data', (data) => {
      console.log('[CSOUND stdout]:', data.toString());
      this.emit('log', data.toString());
    });

    this.child.stderr.on('data', (data) => {
      console.error('[CSOUND stderr]:', data.toString());
      this.emit('log', data.toString());
    });

    this.child.on('error', (error) => {
      console.error('Error in csound:', error);
      this.hadError = true;
      this.setStatus('error');
      this.emit('processError', error);
    });

    try {
      await this.listenForSpawn();
    } catch (error) {
      // close event освободит ссылку на процесс.
      throw error;
    }
  }


  async stop() {
    if (!this.child || !this.closePromise) {
      this.setStatus('stopped');
      return;
    }

    const child = this.child;
    const closed = this.closePromise;

    this.stopping = true;
    this.setStatus('stopping');

    child.kill('SIGINT');

    if (await this.waitFor(closed, 3000)) return;

    child.kill('SIGTERM');

    if (await this.waitFor(closed, 2000)) return;

    child.kill('SIGKILL');

    await this.waitFor(closed, 1000);
  }

  /**
   * Только для синхронного аварийного завершения Node.js.
   */
  forceKill() {
    this.child?.kill('SIGKILL');
  }

  private async waitFor(
    promise: Promise<any>,
    timeout: number,
  ) {
    let timer: NodeJS.Timeout | undefined;

    const result = await Promise.race([
      promise.then(() => true),
      new Promise<boolean>((resolve) => {
        timer = setTimeout(() => resolve(false), timeout);
      }),
    ]);

    if (timer) clearTimeout(timer);

    return result;
  }

  private setStatus(status: CsoundStatus) {
    this.status = status;
    this.emit('status', status);
  }

  private async listenForSpawn() {
    await new Promise<void>((resolve, reject) => {
      if (!this.child) {
        return;
      }
      const onSpawn = () => {
        cleanup();
        this.setStatus('running');
        resolve();
      };

      const onError = (error: Error) => {
        cleanup();
        reject(error);
      };

      const cleanup = () => {
        if (!this.child) {
          return;
        }
        this.child.off('spawn', onSpawn);
        this.child.off('error', onError);
      };

      this.child.once('spawn', onSpawn);
      this.child.once('error', onError);
    });
  }

  private listenForClose() {
    return new Promise<ExitInfo>((resolve) => {
      this.child!.once('close', (code, signal) => {
        const info = { code, signal };

        this.child = null;
        this.closePromise = null;

        if (this.stopping || (!this.hadError && code === 0)) {
          this.setStatus('stopped');
        } else {
          console.error('Error in csound: closed with code', code);
          this.setStatus('error');
        }

        this.emit('exit', info);
        resolve(info);
      });
    });
  }
}
