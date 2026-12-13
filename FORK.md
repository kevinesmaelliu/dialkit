# kevinesmaelliu/dialkit

Fork of [joshpuckett/dialkit](https://github.com/joshpuckett/dialkit) used by skylab / gigafolio.

## Fork changes (2.3.1)

- **Expanded panel drag** — drag from the header (and empty chrome) while open. Upstream excluded `[role="button"]`, which blocked the title row that is the only grab surface.
- **Section copy** — hover a nested folder header to copy that section’s values for an agent prompt.
- **Slider UX** — centered handle; click the value to type immediately.
- **`dialkit/tooltips`** — former [`dialkit-tooltips`](https://github.com/kevinesmaelliu/dialkit-tooltips) package, now a subpath:

```ts
import { useDialKitTooltips } from "dialkit/tooltips";
import "dialkit/tooltips/styles.css";
```

## Install

```bash
npm install github:kevinesmaelliu/dialkit#kevin/custom
```

`dist/` is committed on `kevin/custom` so GitHub installs work without a local build.
