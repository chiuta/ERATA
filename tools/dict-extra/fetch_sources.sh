#!/bin/sh
# Aduce sursele folosite la construirea dict-extra/{crh,rmy,rue,sq,yi} în $SRC (implicit /tmp/dl),
# la commit-urile folosite pe 2026-11-28. Clonările se fac pe rând (în paralel proxy-ul le refuză).
# Fișierele .cfg.json din acest director presupun SRC=/tmp/dl.
set -eu
SRC="${SRC:-/tmp/dl}"; mkdir -p "$SRC"
get() { # get <owner/repo> <commit>
  d="$SRC/$(echo "$1" | tr / _)/repo"
  [ -d "$d/.git" ] || git clone -q --filter=blob:none --no-checkout "https://github.com/$1" "$d"
  git -C "$d" -c gc.auto=0 fetch -q origin "$2" 2>/dev/null || true
  shift_paths="$3"; git -C "$d" -c gc.auto=0 checkout -q "$2" -- $shift_paths
}
get bgodole/korrektor d938b148ebb5b19925fc6acd6c8cf19d2a6829e2 "."
get LibreOffice/dictionaries 79195b017e6d70151337856c59e7d13d311d6630 "sq_AL"
get alephreish/hunspell-yi 9f537e5a46caf571c91d86e8a3cf5d0f4ac77192 "."
get apertium/apertium-crh 10156a7f6002ce8aa4fd342d1db5804c6a5241ba "."
get mozilla-l10n/firefox-l10n b7a80cabb1d736030cc7cc42f82c059104dd8e73 "crh LICENSE"
get wikimedia/mediawiki f0fe6cd265a8e507b5765484bbe4910d2a88c024 "languages/i18n resources/lib/ooui/i18n COPYING"
get Helsinki-NLP/Tatoeba-Challenge bd05f087e91e359a88594bd6d6c99a079e0ac621 "data/test README.md"
get prosvita/QIRIMTATARTILI 28a9c34b0a97023c657f0c7cd12f30ec9932ecf2 "text LICENSE"
get InputNeuron/langcat d3fad508968002b9f9ed901a70412b175cf8fa41 "lang-core/src/main/resources/train2"
get iwsfutcmd/wiktionary_extract 240f6e0598c1d3101cd009194a67305d24a95d2a "wordlists"
get huggingface/fineweb-2 d0defb24f193bb9a5a11b8b14524a03c4858e1b6 "misc/precision_filtering/wordlists-0.85 LICENSE"
get unicode-org/unilex b3a9ae27a0c29eac217bb15a75c6f8d8efb15d17 "data/frequency/rom.txt LICENSE"
get CUNY-CL/wikipron d282e848a211ea31cfd730f0ced8bc8cdab9e83d "data/scrape/tsv/rom_latn_broad.tsv"
get keymanapp/lexical-models 1935a2e53877d5d7a3375eace7b38e4e09e74147 "release/lemkotools/lemkotools.rue.lemko"
get jlapeyra/language-recognition d828a395a72b69fbf395b110f378de18335adb36 "training_272L LICENSE"
get alcideslopes/DE2TLO-DLPDatasets 84fbe91b287045f0ff881c0c8c7cb89b562f47cc "definition/CRH definition/RMY definition/RUE"
get wooorm/udhr d3d38276c91668df9ac4e33e5dac7cd3a14c12b2 "declaration/crh.html"      # doar text de test
get giellalt/corpus-rmy 31ee2ce2e8cdb8987a8049f230db529e284196d2 "converted"           # opțional (rmy.with-giella.cfg.json)
here="$(cd "$(dirname "$0")" && pwd)"
for c in rue rmy crh-latn; do python3 "$here/fetch_mediawiki_i18n.py" "$c" "$SRC/mw-i18n/$c"; done
cat <<MSG
Surse în $SRC. Construire:
  pip install hfst ; (Python >= 3.12: pune pe PYTHONPATH un modul «imp.py» cu  def find_module(*a, **k): raise ImportError)
  grep -v -e 'Dir/LR' -e 'Err/Orth' $SRC/apertium_apertium-crh/repo/apertium-crh.crh.lexc > /tmp/work/crh/RL.lexc
  python3 crh_compile_fst.py /tmp/work/crh/RL.lexc $SRC/apertium_apertium-crh/repo/apertium-crh.crh.twol /tmp/work/crh/crh.RL.hfst
  python3 crh_build.py crh.cfg.json ; python3 corpus_build.py rue.cfg.json ; python3 corpus_build.py rmy.cfg.json
MSG
