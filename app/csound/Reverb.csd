<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

instr Reverb
  S_inst = p6
  kVol = GetVal:k(S_inst, "vol")
  kAmp = VolToAmpk(kVol)
  aL = XGetVal:a(S_inst, "L")
  aR = XGetVal:a(S_inst, "R")
  kFeedback = GetVal:k(S_inst, "feedback")
  kCutoff = GetVal:k(S_inst, "cutoff")
  aOutL, aOutR reverbsc aL, aR, kFeedback, kCutoff
  OutLR S_inst, aOutL*kAmp, aOutR*kAmp
endin

</CsInstruments>
<CsScore>

</CsScore>
</CsoundSynthesizer>
<bsbPanel>
 <label>Widgets</label>
 <objectName/>
 <x>0</x>
 <y>0</y>
 <width>0</width>
 <height>0</height>
 <visible>true</visible>
 <uuid/>
 <bgcolor mode="background">
  <r>240</r>
  <g>240</g>
  <b>240</b>
 </bgcolor>
</bsbPanel>
<bsbPresets>
</bsbPresets>
