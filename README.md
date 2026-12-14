# composer-ui

The `composer-ui` is a simple DAW-like application with an original conception.
It is in fact a browser-based desktop application backed with [Csound](https://csound.com/).

With the `composer-ui` one can create simple musical compositions.

The user first creates a synthesizer scheme from the available instruments and effects
by instantiating them by dragging-and-dropping from the left panel
to the central field of the `SYNTH` tab and then linking the instances
into a scheme.

When the instrument is instantiated, the user can add one or more variations
for each instance on the `VARIATIONS` tab. A variation is a sequence of notes
or chords on the piano-roll.

Finally, the user can organize variations into composition (the right panel
of the `VARIATIONS` tab). The composition consists of steps each of which
is a set of changes to the previous step.

A change is either instruction to play (or switch) a variation of an instrument
instance or stop playing a variation started on a previous step.

When composition is ready, play it with the `Start` button (requires the `csound`
to be installed on the system). Stop it with
the same button.

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see
the result.

## Screenshots

### SYNTH tab

![SYNTH tab](./assets/synth.png)

### VARIATIONS tab

![VARIATIONS tab](./assets/variations.png)
