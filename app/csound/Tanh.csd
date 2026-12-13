<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

instr Tanh
  S_inst = p6
  kK = GetVal:k(S_inst, "gain")
  aL = XGetVal:a(S_inst, "L")
  aR = XGetVal:a(S_inst, "R")

  OutLR S_inst, tanh(aL*kK), tanh(aR*kK)
endin

</CsInstruments>
<CsScore>

</CsScore>
</CsoundSynthesizer>

