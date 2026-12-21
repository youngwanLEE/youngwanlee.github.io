.PHONY: all academic
all: academic

academic: Youngwan_Lee_CV.tex
	mkdir -p output/build ../files
	latexmk -pdf -halt-on-error -interaction=nonstopmode -outdir=output/build $<
	cp output/build/Youngwan_Lee_CV.pdf ../files/
