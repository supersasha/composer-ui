<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "essentials.orc"

;;channels
chn_k "envR",3
chn_k "envS",3
chn_k "envD",3
chn_k "envA",3
chn_k "cutoff",3
chn_k "detune",3

instr SuperSaw
  ;printf_i "SAW1 START: p1=%f note=%d\n", 1, p1, p5
	iAmp = P4ToAmp(p4)
	iFreq = cpsmidinn(p5)
	S_inst = p6
  kDetune = GetVal:k(S_inst, "detune")
  kCutoff = GetVal:k(S_inst, "cutoff")
  iEnvA = GetVal:i(S_inst, "envA")
  iEnvD = GetVal:i(S_inst, "envD")
  iEnvS = GetVal:i(S_inst, "envS")
  iEnvR = GetVal:i(S_inst, "envR")

	iCount = 9
  iK = 4

  aEnv = madsr:a(iEnvA, iEnvD, iEnvS, iEnvR)

	aSig0 = vco2:a(iAmp, iFreq * (1 + (0 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig1 = vco2:a(iAmp, iFreq * (1 + (1 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig2 = vco2:a(iAmp, iFreq * (1 + (2 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig3 = vco2:a(iAmp, iFreq * (1 + (3 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig4 = vco2:a(iAmp, iFreq * (1 + (4 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig5 = vco2:a(iAmp, iFreq * (1 + (5 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig6 = vco2:a(iAmp, iFreq * (1 + (6 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig7 = vco2:a(iAmp, iFreq * (1 + (7 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 
	aSig8 = vco2:a(iAmp, iFreq * (1 + (8 - iK)*kDetune/iCount), 0, 0, random:i(0, 1)); 

	aSig = (aSig0 + aSig1 + aSig2 + aSig3 + aSig4 + aSig5 + aSig6 + aSig7 + aSig8) / 9
	aSig = moogladder:a(aSig, kCutoff, 0)

	OutAll S_inst, aSig * aEnv
  ;outall aSig * aEnv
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
 <width>178</width>
 <height>188</height>
 <visible>true</visible>
 <uuid/>
 <bgcolor mode="background">
  <r>240</r>
  <g>240</g>
  <b>240</b>
 </bgcolor>
 <bsbObject type="BSBKnob" version="2">
  <objectName>detune</objectName>
  <x>8</x>
  <y>10</y>
  <width>80</width>
  <height>80</height>
  <uuid>{1d8fe1d6-2a49-416e-a8dd-b66f17dbdba8}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <minimum>0.00000000</minimum>
  <maximum>0.10000000</maximum>
  <value>0.03125000</value>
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
  <x>9</x>
  <y>96</y>
  <width>80</width>
  <height>25</height>
  <uuid>{f92e40f3-91cc-459e-a48c-30ec1b9074e1}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>Detune</label>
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
  <x>98</x>
  <y>10</y>
  <width>80</width>
  <height>80</height>
  <uuid>{c7aa5617-3a38-4ec9-baee-5a9f86c739b3}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <minimum>100.00000000</minimum>
  <maximum>8000.00000000</maximum>
  <value>1581.25000000</value>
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
  <x>97</x>
  <y>96</y>
  <width>80</width>
  <height>25</height>
  <uuid>{f400c80c-8830-4cfa-a394-a47b4401ae04}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>Cutoff</label>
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
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envA</objectName>
  <x>10</x>
  <y>162</y>
  <width>37</width>
  <height>26</height>
  <uuid>{6a0f6d91-2cac-4b88-9cb4-a14cb5a0dec1}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <alignment>left</alignment>
  <font>Liberation Sans</font>
  <fontsize>10</fontsize>
  <color>
   <r>0</r>
   <g>0</g>
   <b>0</b>
  </color>
  <bgcolor mode="background">
   <r>255</r>
   <g>255</g>
   <b>255</b>
  </bgcolor>
  <value>0.02000000</value>
  <resolution>0.00100000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBLabel" version="2">
  <objectName/>
  <x>12</x>
  <y>139</y>
  <width>27</width>
  <height>22</height>
  <uuid>{75ab0144-17c2-4600-90ca-d078630a05d6}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>A</label>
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
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envD</objectName>
  <x>53</x>
  <y>162</y>
  <width>37</width>
  <height>26</height>
  <uuid>{8272b91f-6a6e-456c-b4d3-281a95f45711}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <alignment>left</alignment>
  <font>Liberation Sans</font>
  <fontsize>10</fontsize>
  <color>
   <r>0</r>
   <g>0</g>
   <b>0</b>
  </color>
  <bgcolor mode="background">
   <r>255</r>
   <g>255</g>
   <b>255</b>
  </bgcolor>
  <value>1.17300000</value>
  <resolution>0.00100000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBLabel" version="2">
  <objectName/>
  <x>55</x>
  <y>139</y>
  <width>27</width>
  <height>22</height>
  <uuid>{9821a368-f5ae-44c8-92af-7cadd84edfa3}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>D</label>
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
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envS</objectName>
  <x>96</x>
  <y>162</y>
  <width>37</width>
  <height>26</height>
  <uuid>{dac852a8-dc17-4f19-a629-56112ef7e0a8}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <alignment>left</alignment>
  <font>Liberation Sans</font>
  <fontsize>10</fontsize>
  <color>
   <r>0</r>
   <g>0</g>
   <b>0</b>
  </color>
  <bgcolor mode="background">
   <r>255</r>
   <g>255</g>
   <b>255</b>
  </bgcolor>
  <value>0.00000000</value>
  <resolution>0.00100000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>1.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBLabel" version="2">
  <objectName/>
  <x>99</x>
  <y>139</y>
  <width>27</width>
  <height>22</height>
  <uuid>{45fa76d2-18da-4fd1-9a5a-857bca5f25d6}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>S</label>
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
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envR</objectName>
  <x>139</x>
  <y>162</y>
  <width>37</width>
  <height>26</height>
  <uuid>{13cd184e-f02f-4456-9171-3e04f3c56c57}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description/>
  <alignment>left</alignment>
  <font>Liberation Sans</font>
  <fontsize>10</fontsize>
  <color>
   <r>0</r>
   <g>0</g>
   <b>0</b>
  </color>
  <bgcolor mode="background">
   <r>255</r>
   <g>255</g>
   <b>255</b>
  </bgcolor>
  <value>0.15200000</value>
  <resolution>0.00100000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBLabel" version="2">
  <objectName/>
  <x>141</x>
  <y>139</y>
  <width>27</width>
  <height>22</height>
  <uuid>{5096dc09-18af-4061-bf3d-ac2c51a3ffdf}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <label>R</label>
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
