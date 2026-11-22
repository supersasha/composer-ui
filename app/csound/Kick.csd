<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "essentials.orc"

;;channels
chn_k "pregain",3


instr Kick
  iAmp = P4ToAmp(p4)
  ;printf_i "iAmp = %f\n", 1, iAmp
  S_inst = p6
  kPregain = GetVal:k(S_inst, "pregain")
	printf "pregain = %f\n", 1, kPregain 

  ; Амплитудная огибающая
  aEnv linsegr 1, 0.02, 0.7, 0.1, 0.3, 0.2, 0

  ; Огибающая частоты (ключ к "удару")
  kFreq linseg 120, 0.02, 50, 0.1, 40


  ; Осциллятор
  aSig poscil 1, kFreq

  aSig = tanh(kPregain*aSig)


  ; Можно применить tanh, для более отчетливого звука на плохих колонках:
  ; OutAll S_inst, tanh(3*aOsc) * iAmp
  OutAll S_inst, aSig * aEnv * iAmp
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
 <width>84</width>
 <height>115</height>
 <visible>true</visible>
 <uuid/>
 <bgcolor mode="background">
  <r>240</r>
  <g>240</g>
  <b>240</b>
 </bgcolor>
 <bsbObject version="2" type="BSBKnob">
  <objectName>pregain</objectName>
  <x>4</x>
  <y>8</y>
  <width>80</width>
  <height>80</height>
  <uuid>{558f4ac3-7948-46ff-86a1-ce49e3d7e36f}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <minimum>1.00000000</minimum>
  <maximum>10.00000000</maximum>
  <value>3.81250000</value>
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
 <bsbObject version="2" type="BSBLabel">
  <objectName/>
  <x>4</x>
  <y>90</y>
  <width>80</width>
  <height>25</height>
  <uuid>{022c73e6-8b27-4c40-abef-414ca22d3ab1}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>pregain</label>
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
