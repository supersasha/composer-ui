<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

instr Compress
  S_inst = p6
  aL = XGetVal:a(S_inst, "L")
  aR = XGetVal:a(S_inst, "R")
  kRatio = GetVal:k(S_inst, "ratio")
  iPostgain = GetVal:i(S_inst, "postgain")
  kThreshold = GetVal:k(S_inst, "threshold")

  iF = pow(10, iPostgain / 20)

  ; Compressor
  aLc compress2 aL, aL, -100, -52, -30, kRatio, 0.05, 0.1, 0.01
  aRc compress2 aR, aR, -100, -52, -30, kRatio, 0.05, 0.1, 0.01

  ; Postgain
  aLc = iF * aLc
  aRc = iF * aRc

  aLc = Limit(aLc, kThreshold)
  aRc = Limit(aRc, kThreshold)

  OutLR S_inst, aLc, aRc
endin

</CsInstruments>
<CsScore>

</CsScore>
</CsoundSynthesizer>
