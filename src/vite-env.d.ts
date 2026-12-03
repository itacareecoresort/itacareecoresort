/// <reference types="vite/client" />

declare module '*?format=webp&w=480;768;1280;1920&as=picture' {
  import type { ImagetoolsPicture } from './types/media';
  const picture: ImagetoolsPicture;
  export default picture;
}

declare module '*?format=webp&w=400;640;900&as=picture' {
  import type { ImagetoolsPicture } from './types/media';
  const picture: ImagetoolsPicture;
  export default picture;
}

declare module '*?format=webp&w=480;960&as=picture' {
  import type { ImagetoolsPicture } from './types/media';
  const picture: ImagetoolsPicture;
  export default picture;
}

declare module '*?as=picture' {
  import type { ImagetoolsPicture } from './types/media';
  const picture: ImagetoolsPicture;
  export default picture;
}
