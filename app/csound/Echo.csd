<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

instr Echo
  S_inst = p6
  aL = XGetVal:a(S_inst, "L")
  aR = XGetVal:a(S_inst, "R")
  kFeedback = GetVal:k(S_inst, "feedback")
  iDelay = GetVal:i(S_inst, "delay")

  aLd delayr iDelay
  delayw kFeedback * (aL + aLd)

  aRd delayr iDelay
  delayw kFeedback * (aR + aRd)

  OutLR S_inst, aL + aLd, aR + aRd
endin

</CsInstruments>
<CsScore>

</CsScore>
</CsoundSynthesizer>
