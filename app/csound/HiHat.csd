<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

;;channels
chn_k "cutoff",3
chn_k "len",3

instr HiHat
  S_inst = p6
  iVol = GetVal(S_inst, "vol")
  iAmp = VolToAmp(iVol)

  iLen = GetVal:i(S_inst, "len")
  kCutoff = GetVal:k(S_inst, "cutoff")

  aEnv expseg 1, iLen, 0.0000001
  aNoise rand 1

  aHP buthp aNoise, kCutoff

  OutAll S_inst, aHP * aEnv * iAmp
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
 <width>87</width>
 <height>118</height>
 <visible>true</visible>
 <uuid/>
 <bgcolor mode="background">
  <r>240</r>
  <g>240</g>
  <b>240</b>
 </bgcolor>
 <bsbObject type="BSBKnob" version="2">
  <objectName>len</objectName>
  <x>7</x>
  <y>9</y>
  <width>80</width>
  <height>80</height>
  <uuid>{11a154e2-e3bd-4b71-adda-21f4c2371819}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <minimum>0.01000000</minimum>
  <maximum>5.00000000</maximum>
  <value>0.57137500</value>
  <mode>lin</mode>
  <mouseControl act="">continuous</mouseControl>
  <resolution>0.01000000</resolution>
  <randomizable group="0">false</randomizable>
  <color>
   <r>245</r>
   <g>124</g>
   <b>0</b>
  </color>
  <textcolor>#512900</textcolor>
  <border>0</border>
  <borderColor>#512900</borderColor>
  <showvalue>true</showvalue>
  <flatstyle>true</flatstyle>
  <integerMode>false</integerMode>
 </bsbObject>
 <bsbObject type="BSBLabel" version="2">
  <objectName/>
  <x>7</x>
  <y>93</y>
  <width>80</width>
  <height>25</height>
  <uuid>{a22ab43c-17e1-4a87-ac6a-a39efb12cd86}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>len</label>
  <alignment>left</alignment>
  <valignment>top</valignment>
  <font>Liberation Sans</font>
  <fontsize>10</fontsize>
  <precision>3</precision>
  <color>
   <r>0</r>
   <g>0</g>
   <b>0</b>
  </color>
  <bgcolor mode="nobackground">
   <r>255</r>
   <g>255</g>
   <b>255</b>
  </bgcolor>
  <bordermode>false</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>0</borderwidth>
 </bsbObject>
 <bsbObject type="BSBKnob" version="2">
  <objectName>cutoff</objectName>
  <x>95</x>
  <y>9</y>
  <width>80</width>
  <height>80</height>
  <uuid>{1110e99b-95c3-40e0-8ef9-ee6ce81bb2fe}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <minimum>100.00000000</minimum>
  <maximum>16000.00000000</maximum>
  <value>7851.25000000</value>
  <mode>lin</mode>
  <mouseControl act="">continuous</mouseControl>
  <resolution>0.01000000</resolution>
  <randomizable group="0">false</randomizable>
  <color>
   <r>245</r>
   <g>124</g>
   <b>0</b>
  </color>
  <textcolor>#512900</textcolor>
  <border>0</border>
  <borderColor>#512900</borderColor>
  <showvalue>true</showvalue>
  <flatstyle>true</flatstyle>
  <integerMode>false</integerMode>
 </bsbObject>
 <bsbObject type="BSBLabel" version="2">
  <objectName/>
  <x>95</x>
  <y>93</y>
  <width>80</width>
  <height>25</height>
  <uuid>{a4311acf-cdf0-4ca3-a23c-ef65a5a4260a}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>cutoff</label>
  <alignment>left</alignment>
  <valignment>top</valignment>
  <font>Liberation Sans</font>
  <fontsize>10</fontsize>
  <precision>3</precision>
  <color>
   <r>0</r>
   <g>0</g>
   <b>0</b>
  </color>
  <bgcolor mode="nobackground">
   <r>255</r>
   <g>255</g>
   <b>255</b>
  </bgcolor>
  <bordermode>false</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>0</borderwidth>
 </bsbObject>
</bsbPanel>
<bsbPresets>
</bsbPresets>
