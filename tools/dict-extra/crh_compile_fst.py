#!/usr/bin/env python3
"""Compilează analizorul apertium-crh (lexc + twol) cu HFST (pachetul PyPI `hfst`).

Folosire: PYTHONPATH=<shim imp> python3 crh_compile_fst.py LR.lexc apertium-crh.crh.twol out.hfst
LR.lexc = apertium-crh.crh.lexc fără liniile „Dir/RL” și „Use/Circ” (ca în Makefile.am, ținta LR-debug).
Rezultat: transductor analiză:suprafață (lexc ∘∩ twol), minimizat.
"""
import sys, hfst
lexc, twol, out = sys.argv[1:4]
hfst.set_default_fst_type(hfst.ImplementationType.FOMA_TYPE)
t = hfst.compile_lexc_file(lexc)
print('lexc states', t.number_of_states(), file=sys.stderr)
hfst.compile_twolc_file(twol, out + '.twol', resolve_left_conflicts=True, resolve_right_conflicts=True)
ist = hfst.HfstInputStream(out + '.twol')
rules = []
while not ist.is_eof():
    rules.append(ist.read())
ist.close()
print('twol rules', len(rules), file=sys.stderr)
t.compose_intersect(tuple(rules))
t.minimize()
print('composed states', t.number_of_states(), file=sys.stderr)
ost = hfst.HfstOutputStream(filename=out, type=t.get_type())
ost.write(t); ost.close()
