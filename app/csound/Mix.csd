<CsoundSynthesizer>
<CsOptions>
-odac --midi-velocity-amp=4 --midi-key=5
</CsOptions>
<CsInstruments>

#include "../../composer/csound/essentials.orc"

instr Mix
	S_inst = p6
	
	aL = XGetVal:a(S_inst, "L")
	aR = XGetVal:a(S_inst, "R")

	OutLR S_inst, aL, aR
endin

</CsInstruments>
<CsScore>
</CsScore>
</CsoundSynthesizer>

