<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

giPrePiano_TabZero = ftgen:i(0, 0, 8, 2, 0)

instr PrePiano
	iFreq = cpsmidinn(p5)
  S_inst = p6
  iVol = GetVal(S_inst, "vol")
  iAmp = VolToAmp(iVol)

	aEnv = madsr:a(0.01, 0.1, 1, 0.5)
	aL, aR prepiano \
		iFreq, \
		3, \               ;iNS - number of strings
		0.02, \              ;iD - detune 
		0.001, \               ;iK - stiffness
		8, \               ;iT30 - 30 db decay time, seconds
		0.001, \           ;iB - high freq loss
		1, \               ;1-clamped, 2-pivoting, 3-free
		1, \               ;1-clamped, 2-pivoting, 3-free
		0.3, \               ;iMass - hammer mass, gramms
		2000, \            ;freq of natural vibrations of hammer
		0, \           ;initial pos of hammer
		0.13, \            ;позиция удара молоточка от 0 до 1
		1 /* Should be velocity */ *100, \        ;скорость удара
		0.0, \               ;scanning frequency of the reading place
		0.1, \             ;scanning frequency spread. 
		giPrePiano_TabZero, \
		giPrePiano_TabZero
	aQ = iAmp*aEnv
	OutLR S_inst, aL*aQ, aR*aQ
endin


</CsInstruments>
<CsScore>
</CsScore>
</CsoundSynthesizer>
