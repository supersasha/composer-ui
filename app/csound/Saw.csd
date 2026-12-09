<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "essentials.orc"

giSawTab ftgen 0, 0, 65636, 10, 1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/7, 1/8, 1/9, 1/10, 1/11, 1/12, 1/13, 1/14, 1/15, 1/16, 1/17, 1/18, 1/19, 1/20

;;channels
chn_k "fmodfreq",3
chn_k "fmodamp",3
chn_k "reson",3
chn_k "envR",3
chn_k "envS",3
chn_k "envD",3
chn_k "envA",3
chn_k "fenvR",3
chn_k "fenvS",3
chn_k "fenvD",3
chn_k "fenvA",3
chn_k "cutoff",3
chn_k "gain",3


instr Saw
  iFreq = cpsmidinn(p5)
  S_inst = p6
  iVol = GetVal:i(S_inst, "vol")
  iAmp = VolToAmp(iVol)

  iVel = p4
  iVelAmp = VelToAmp(iVel)

  kCutoff = GetVal:k(S_inst, "cutoff")
  kReson = GetVal:k(S_inst, "reson")
  kFModAmp = GetVal:k(S_inst, "fmodamp")
  kFModFreq = GetVal:k(S_inst, "fmodfreq")


  iFEnvA = GetVal:i(S_inst, "fenvA")
  iFEnvD = GetVal:i(S_inst, "fenvD")
  iFEnvS = GetVal:i(S_inst, "fenvS")
  iFEnvR = GetVal:i(S_inst, "fenvR")

  iEnvA = GetVal:i(S_inst, "envA")
  iEnvD = GetVal:i(S_inst, "envD")
  iEnvS = GetVal:i(S_inst, "envS")
  iEnvR = GetVal:i(S_inst, "envR")


  aEnv mxadsr iEnvA, iEnvD, iEnvS, iEnvR 
  ;aSig vco2 iAmp, iFreq;, 2, 0.9

  aSig poscil iAmp, iFreq, giSawTab
  aSig2 poscil iAmp/2, iFreq/2;, giSawTab
  aSig3 =0;poscil iAmp/3, iFreq/3;, giSawTab
  aSig4 poscil iAmp/4, iFreq/4;, giSawTab
  aSig = (aSig+aSig2+aSig3+aSig4)/4


  aFltEnv mxadsr iFEnvA, iFEnvD, iFEnvS, iFEnvR
  aFltMod poscil kFModAmp, kFModFreq
  aResEnv = kReson*aFltEnv
  aSig moogladder aSig, aFltEnv*(1+aFltMod)*kCutoff*iVelAmp, aResEnv*iVelAmp

  OutAll S_inst, aSig*aEnv*iAmp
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
 <width>487</width>
 <height>410</height>
 <visible>true</visible>
 <uuid/>
 <bgcolor mode="background">
  <r>240</r>
  <g>240</g>
  <b>240</b>
 </bgcolor>
 <bsbObject type="BSBKnob" version="2">
  <objectName>gain</objectName>
  <x>13</x>
  <y>24</y>
  <width>80</width>
  <height>80</height>
  <uuid>{75191426-8a40-4df6-8fff-a843b6805760}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>Gain</description>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <value>0.50000000</value>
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
 <bsbObject type="BSBKnob" version="2">
  <objectName>cutoff</objectName>
  <x>100</x>
  <y>24</y>
  <width>80</width>
  <height>80</height>
  <uuid>{8c67fa1e-6a0e-4f53-9245-19495c2c5cbe}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>Cutoff</description>
  <minimum>0.00000000</minimum>
  <maximum>20000.00000000</maximum>
  <value>11250.00000000</value>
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
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envA</objectName>
  <x>9</x>
  <y>132</y>
  <width>37</width>
  <height>28</height>
  <uuid>{58d20241-656b-4114-ba6e-7a2499bdb756}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>EnvA</description>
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
  <value>0.03000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>1.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envD</objectName>
  <x>50</x>
  <y>131</y>
  <width>37</width>
  <height>28</height>
  <uuid>{5dd7b45d-28de-4b17-9e52-5d07fdecb864}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>EnvD</description>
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
  <value>2.40000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envS</objectName>
  <x>95</x>
  <y>132</y>
  <width>37</width>
  <height>28</height>
  <uuid>{f0a2e884-85fc-4606-a50b-3454ba1d5f46}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>EnvS</description>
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
  <value>0.85000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>1.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>envR</objectName>
  <x>138</x>
  <y>132</y>
  <width>37</width>
  <height>28</height>
  <uuid>{139cc2b9-0803-4648-b7dc-f7d9de40e948}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>EnvR</description>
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
  <value>0.79000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>fenvA</objectName>
  <x>10</x>
  <y>168</y>
  <width>37</width>
  <height>28</height>
  <uuid>{37ecc0e5-171b-4fa7-b42d-3916ba4d36bf}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>FltEnvA</description>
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
  <value>0.01000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>1.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>fenvD</objectName>
  <x>51</x>
  <y>167</y>
  <width>37</width>
  <height>28</height>
  <uuid>{5ebcf9ca-7a90-4e2a-aa92-bba9076f7a49}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>FltEnvD</description>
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
  <value>2.63000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>fenvS</objectName>
  <x>96</x>
  <y>168</y>
  <width>37</width>
  <height>28</height>
  <uuid>{1b4bf240-121c-4f8e-a4a6-6e52bb1b1fc3}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>FltEnvS</description>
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
  <value>0.12000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>1.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBScrollNumber" version="2">
  <objectName>fenvR</objectName>
  <x>139</x>
  <y>168</y>
  <width>37</width>
  <height>28</height>
  <uuid>{d7dded82-f02f-412a-80c3-7cf3ee9fc6d6}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>FltEnvR</description>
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
  <value>0.34000000</value>
  <resolution>0.01000000</resolution>
  <minimum>0.00000000</minimum>
  <maximum>10.00000000</maximum>
  <bordermode>true</bordermode>
  <borderradius>1</borderradius>
  <borderwidth>1</borderwidth>
  <randomizable group="0">false</randomizable>
  <mouseControl act=""/>
 </bsbObject>
 <bsbObject type="BSBKnob" version="2">
  <objectName>reson</objectName>
  <x>188</x>
  <y>24</y>
  <width>80</width>
  <height>80</height>
  <uuid>{dc32bafb-74be-4c21-ba8f-00ac5847ec38}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>Resonance (Max)</description>
  <minimum>0.00000000</minimum>
  <maximum>1.00000000</maximum>
  <value>0.33750000</value>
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
 <bsbObject type="BSBScope" version="2">
  <objectName/>
  <x>113</x>
  <y>260</y>
  <width>350</width>
  <height>150</height>
  <uuid>{6c4dab50-6928-48ef-af39-dac3ed5b288c}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>-3</midicc>
  <description/>
  <value>-255.00000000</value>
  <type>scope</type>
  <zoomx>2.00000000</zoomx>
  <zoomy>1.00000000</zoomy>
  <dispx>1.00000000</dispx>
  <dispy>1.00000000</dispy>
  <mode>0.00000000</mode>
  <triggermode>NoTrigger</triggermode>
 </bsbObject>
 <bsbObject type="BSBKnob" version="2">
  <objectName>fmodamp</objectName>
  <x>320</x>
  <y>50</y>
  <width>80</width>
  <height>80</height>
  <uuid>{b50f7476-c46b-4a91-88ec-53b86f9c97ff}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>Flt Mod Amplitude</description>
  <minimum>0.00000000</minimum>
  <maximum>1.00000000</maximum>
  <value>0.40000000</value>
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
 <bsbObject type="BSBKnob" version="2">
  <objectName>fmodfreq</objectName>
  <x>407</x>
  <y>50</y>
  <width>80</width>
  <height>80</height>
  <uuid>{a4cd480f-2b13-47c1-b856-f458403cc6e1}</uuid>
  <visible>true</visible>
  <midichan>0</midichan>
  <midicc>0</midicc>
  <description>Flt Mod Frequency</description>
  <minimum>0.00000000</minimum>
  <maximum>100.00000000</maximum>
  <value>5.00000000</value>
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
</bsbPanel>
<bsbPresets>
</bsbPresets>
