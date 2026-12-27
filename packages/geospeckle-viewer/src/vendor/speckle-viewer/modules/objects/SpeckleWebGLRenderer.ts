/* Changed by Bedrock.engineer to run on three.js r167, see README.md in speckle-viewer/ */
import {
  Camera,
  ColorManagement,
  Material,
  Matrix4,
  MeshStandardMaterial,
  Vector3,
  WebGLRenderer,
  type WebGLRendererParameters
} from 'three'
import { Geometry } from '../converter/Geometry.js'

/** The viewer picks its colors as three.js r140 took them: hex values used as they are, not
 *  converted from sRGB to linear
 */
ColorManagement.enabled = false

export class RTEBuffers {
  private _cache: RTEBuffers | undefined

  viewer: Vector3 = new Vector3()
  viewerLow: Vector3 = new Vector3()
  viewerHigh: Vector3 = new Vector3()
  rteViewModelMatrix: Matrix4 = new Matrix4()

  shadowViewer: Vector3 = new Vector3()
  shadowViewerLow: Vector3 = new Vector3()
  shadowViewerHigh: Vector3 = new Vector3()
  rteShadowViewModelMatrix: Matrix4 = new Matrix4()
  rteShadowMatrix: Matrix4 = new Matrix4()

  copy(from: RTEBuffers, to: RTEBuffers) {
    to.viewer.copy(from.viewer)
    to.viewerLow.copy(from.viewerLow)
    to.viewerHigh.copy(from.viewerHigh)
    to.rteViewModelMatrix.copy(from.rteViewModelMatrix)

    to.shadowViewer.copy(from.shadowViewer)
    to.shadowViewerLow.copy(from.shadowViewerLow)
    to.shadowViewerHigh.copy(from.shadowViewerHigh)
    to.rteShadowViewModelMatrix.copy(from.rteShadowViewModelMatrix)
    to.rteShadowMatrix.copy(from.rteShadowMatrix)
  }

  push() {
    if (!this._cache) this._cache = new RTEBuffers()
    this.copy(this, this._cache)
  }

  pop() {
    if (!this._cache) this._cache = new RTEBuffers()
    this.copy(this._cache, this)
  }
}

export class SpeckleWebGLRenderer extends WebGLRenderer {
  public RTEBuffers = new RTEBuffers()

  constructor(parameters?: WebGLRendererParameters) {
    super(parameters)
    /** three.js r166 removed Material.onBeforeRender, which the speckle materials use to set
     *  their uniforms (without them nothing is visible). We call it ourselves, where three.js
     *  used to: right before the draw. As before, not when rendering shadow maps (no scene)
     */
    const renderBufferDirect = this.renderBufferDirect
    this.renderBufferDirect = (camera, scene, geometry, material, object, group) => {
      if (scene && material.onBeforeRender !== Material.prototype.onBeforeRender)
        material.onBeforeRender(this, scene, camera, geometry, object, group)
      /** Since r163 the scene's environment ignores the material's own envMapIntensity, which is
       *  how the viewer sets the indirect light
       */
      if (scene && (material as MeshStandardMaterial).isMeshStandardMaterial)
        scene.environmentIntensity = (material as MeshStandardMaterial).envMapIntensity
      renderBufferDirect(camera, scene, geometry, material, object, group)
    }
  }

  updateRTEViewModel(camera: Camera) {
    this.RTEBuffers.rteViewModelMatrix.copy(camera.matrixWorldInverse)
    this.RTEBuffers.rteViewModelMatrix.elements[12] = 0
    this.RTEBuffers.rteViewModelMatrix.elements[13] = 0
    this.RTEBuffers.rteViewModelMatrix.elements[14] = 0

    this.RTEBuffers.viewer.set(
      camera.matrixWorld.elements[12],
      camera.matrixWorld.elements[13],
      camera.matrixWorld.elements[14]
    )

    Geometry.DoubleToHighLowVector(
      this.RTEBuffers.viewer,
      this.RTEBuffers.viewerLow,
      this.RTEBuffers.viewerHigh
    )
  }
}
