<script>
import { T } from '@threlte/core'
import { MeshBasicMaterial, PerspectiveCamera, Sphere, SphereGeometry } from 'three';
</script>

<T.Mesh>
    <T.SphereGeometry args={[2, 32,32]}/>
    <T.MeshBasicMaterial color="#B47DE8" />
</T.Mesh>