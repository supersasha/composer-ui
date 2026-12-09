<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

instr Clap
  S_inst = p6
  iVol = GetVal(S_inst, "vol")
  iAmp = VolToAmp(iVol)
  aEnv linseg 1, 0.01, 0.3, 0.05, 0
  aNoise rand 0.7

  iSplit = 0.020
  ; немного "расщепления" (как несколько хлопков)
  a1 delay aNoise * aEnv, iSplit
  a2 delay aNoise * aEnv, iSplit * 2

  OutAll S_inst, (aNoise*aEnv + 0.4*a1 + 0.1*a2) * iAmp
endin

</CsInstruments>
<CsScore>

</CsScore>
</CsoundSynthesizer>

