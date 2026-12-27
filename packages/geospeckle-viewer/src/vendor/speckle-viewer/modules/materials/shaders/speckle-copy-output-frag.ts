/* Changed by Bedrock.engineer to run on three.js r167, see README.md in speckle-viewer/ */
export const speckleCopyOutputFrag = `
    uniform float opacity;
    uniform sampler2D tDiffuse;
    varying vec2 vUv;

    #include <packing>

    void main() {
        vec4 inSample = texture2D( tDiffuse, vUv );
        vec3 outSample = inSample.rgb;
        #if INPUT_TYPE == 0
            /** 
                Un-premultiply alpha
            */
            inSample.rgb /= inSample.a;
            outSample = LinearTosRGB( inSample ).rgb;
        #elif INPUT_TYPE == 1
            outSample.rgb = vec3(unpackRGBAToDepth(inSample));
        #elif INPUT_TYPE == 2
            outSample.rgb = unpackRGBToNormal(inSample.rgb);
        #endif

        gl_FragColor.rgb = outSample;
        gl_FragColor.a = inSample.a;
    }`
