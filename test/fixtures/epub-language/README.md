# Language and font fixtures

Text examples are short owned synthetic samples of Latin, Arabic, Urdu, Hebrew, Persian, Hindi, Marathi, Sanskrit, Gujarati, Bengali, Gurmukhi, Tamil, Telugu, Kannada, Malayalam, simplified/traditional Chinese, Japanese and Korean. Exact characters, language tags, source order and navigation are tested. These are not signed native-language proofs.

`synthetic.ttf` was created locally with fontTools FontBuilder. It maps printable ASCII and é to synthetic rectangular glyphs. The fixture's embedding flags permit test embedding/subsetting; no third-party font or customer asset is included. It exists to test real font parsing, restrictions, subset bytes and missing-code-point reports. Its boxes are deliberate: it is **not** suitable as a reading font, typography reference or evidence of correct shaping.

Actual scripts, ligatures, marks, numeral styles and reader font behavior require authorized real project fonts and native-language human evidence. A Unicode cmap pass does not establish those outcomes.
