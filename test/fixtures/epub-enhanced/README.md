# Owned synthetic enhanced EPUB fixtures

`tone.mp3` is a two-second 440 Hz generated tone (MPEG-1 Layer III, 44.1 kHz, 128 kbps). `lesson.mp4` is a two-second solid blue 320×180 H.264 frame with a generated AAC tone. They were created locally using FFmpeg; they contain no third-party recording, voice, artwork or customer publication.

The MP3 uses no Xing or ID3 metadata so the bounded frame inspector can inspect the complete supported stream. Posters, captions and the connected-box SVG are generated directly in the test fixture code.

These files test resource packaging, codec/duration inspection, rights associations, captions and timing references. A tone is not speech: these fixtures do not establish narration accuracy, phoneme timing, real speaker alignment or native EPUB-reader support. No FFmpeg production transcoder is invoked by the application.
