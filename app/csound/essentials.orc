#ifndef ESSENTIALS_INC
#define ESSENTIALS_INC #1#

sr = 44100
ksmps = 64
nchnls = 2
0dbfs = 1

opcode IsDebug, i, 0
  iMidi = midichn:i()
  iDebug = 0
  if iMidi > 0 then
    iDebug = 1
  endif
  xout iDebug
endop

; obsolete, don't use
opcode P4ToAmp, i, i
  ip4 xin
  iAmp = ip4
  if IsDebug() == 0 then
    iAmp = ampdbfs(ip4)
  endif
  xout iAmp
endop

; iVel = 0..1
opcode VelToAmp, i, i
  iVel xin
  xout iVel * iVel
endop

; iVol - volume in dB
opcode VolToAmp, i, i
  iVol xin
  xout ampdbfs(iVol)
endop

opcode VolToAmpk, k, k
  kVol xin
  xout ampdbfs(kVol)
endop

opcode GetChanInName, S, SS
	S_inst, S_name xin
	S_prefix = sprintfk("%s_i_", S_inst)
	if IsDebug() == 1 then
	  S_prefix = ""
	endif	
	
	S_chanName = sprintfk("%s%s", S_prefix, S_name)
	xout S_chanName
endop

opcode GetChanOutName, S, SS
  S_inst, S_name xin
  S_chanName = sprintf("%s_o_%s", S_inst, S_name)
  xout S_chanName
endop

; GET_PARAM

opcode GetVal, i, SS
	S_inst, S_name xin
	S_chanName = GetChanInName:S(S_inst, S_name)
	iVal = chnget:i(S_chanName)
	xout iVal
endop

; Use with GetVal:k !!! (note :k at the end) or it will work with i-rate
opcode GetVal, k, SS
	S_inst, S_name xin
	S_chanName = GetChanInName:S(S_inst, S_name)
	kVal = chnget:k(S_chanName)
	xout kVal
endop

opcode GetVal, a, SS
	S_inst, S_name xin
	S_chanName = GetChanInName:S(S_inst, S_name)
	aVal = chnget:a(S_chanName)
	xout aVal
endop

; Get and clear a-val
opcode XGetVal, a, SS
	S_inst, S_name xin
	S_chanName = GetChanInName:S(S_inst, S_name)
  printf_i "XGetVal chan: %s\n", 1, S_chanName 
	aVal = chnget:a(S_chanName)
  ;kVal = aVal
  ;printk 0.1, kVal
  chnclear S_chanName
	xout aVal
endop

; OUT

opcode OutLR, 0, Saa
	S_inst, aL, aR xin
	S_left = GetChanOutName:S(S_inst, "L")
	S_right = GetChanOutName:S(S_inst, "R")
	if IsDebug() == 1 || strcmp(S_inst, "") == 0 then
	  out aL, aR
	else
    ;printf_i "S_left: %s\n", 1, S_left
    ;printf_i "S_right: %s\n", 1, S_right
	  chnmix aL, S_left
	  chnmix aR, S_right
	endif
endop

opcode OutAll, 0, Sa
	S_inst, aV xin
	OutLR S_inst, aV, aV
endop

opcode Limit, a, ak
  aX, kX0 xin

  aAbs = abs(aX)
  aZero = 0
  aExcess max aAbs - kX0, aZero

  aOut = signum(aX) * (aAbs - aExcess + (1-kX0) * tanh(aExcess))

  xout aOut
endop

#end
