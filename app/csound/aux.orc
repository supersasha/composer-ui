massign 0, 0

giOscHandle OSCinit 3002

instr SetParam
	S_inst = p4
	S_name = p5
	iVal = p6

	S_chanName = GetChanInName:S(S_inst, S_name)
  ;printf_i "iVal (inst: %s, name: %s, chan: %s): %f\n", 1, S_inst, S_name, S_chanName, iVal
	chnset iVal, S_chanName
endin

instr MidiRouter
    S_instr = p4
    S_inst = p5
    iVol = p6
    printf_i "MIDI VOLUME: %f\n", 1, iVol
    kStatus, kChan, kNote, kVelocity midiin
    iInstr nstrnum S_instr

    ; NOTE ON
    if kStatus == 144 then
        ; MIDI velocity 1..127 -> -60..0 dB
        ;kVolume = -60 + 60 * kVelocity / 127
        kVolume = dbamp:k(ampmidid:k(kVelocity, 50)) + iVol

        ; Например, MIDI note 60 -> "Saw.060"
        kInstr = iInstr + kNote / 1000.0
        S_name sprintfk "%s.%03d", S_instr, kNote
        schedulek S_name, 0, -1, kVolume, kNote, S_inst

    ; NOTE OFF
    elseif kStatus == 128 then
        ; 1 = oldest instance
        ; 1 = allow release
        kInstr = iInstr + kNote / 1000.0
        turnoff2 kInstr, 13, 1

    ; Other events
    elseif kStatus != 0 then
        ;printks "kStatus: %d\n", 0, kStatus
    endif

endin

instr KnobsHandler
  S_inst = ""
  S_name = ""
  kVal init 0

nxtmsg:
  kk OSClisten giOscHandle, "/knob", "ssf", S_inst, S_name, kVal
  if (kk == 0) goto ex
	S_chanName = GetChanInName:S(S_inst, S_name)
  ;printks "inst=%s, name=%s, val=%f, chan=%s\\n", 0, S_inst, S_name, kVal, S_chanName
  chnset kVal, S_chanName
  kgoto nxtmsg

ex:
endin
