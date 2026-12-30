What is in this folder
The helper page uses these files to make a depth map for every new photo, on your own phone or computer. Nothing is sent anywhere.

depth.onnx                      Depth Anything V2, small model (Apache License 2.0), made smaller for the browser. https://github.com/DepthAnything/Depth-Anything-V2
fill.onnx                       MI-GAN by Picsart (MIT License): paints in what lies behind people and things, for the files in world/. https://github.com/Picsart-AI-Research/MI-GAN
search-text.onnx, search-photo.onnx, search-words.txt   TinyCLIP ViT-8M/16 Text-3M (MIT License), made smaller for the browser; it finds photos by what is in them. https://github.com/microsoft/Cream/tree/main/TinyCLIP. The word list is the one of CLIP (MIT License, OpenAI)
search.json                     what that model saw in every photo, as numbers
webp_enc.js, webp_enc.wasm      WebP encoder from jSquash / Squoosh (Apache License 2.0), for the light copies in web/. https://github.com/jamsinclair/jSquash
ort.wasm.min.js, ort-wasm-*     ONNX Runtime Web (MIT License), the program that runs the model. https://github.com/microsoft/onnxruntime
lands.json (one folder up)      Outlines of the countries, from Natural Earth (public domain).
