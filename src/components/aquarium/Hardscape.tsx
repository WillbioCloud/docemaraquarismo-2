import { useId } from 'react'

// The source is the responsive poster already decoded by the browser. Coordinates
// trace the lower right bank at 2x (1376 × 768), with no fish inside the contour.
const bank = `
  M0 700 V656 Q36 631 74 647 Q60 616 23 596 Q61 604 84 638
  L96 589 Q98 622 91 656 L113 632 128 598 130 578 148 534 159 491
  Q166 481 184 480 L206 453 Q210 440 233 437 L250 406
  Q264 390 302 395 L326 403 L359 400 403 416
  Q350 396 315 377 Q346 369 389 387 L458 410 438 378
  Q417 372 423 368 L472 373 444 354 402 346 372 340
  Q330 332 303 338 Q321 318 397 332 L439 338 437 324
  Q459 321 501 363 L515 373 529 326
  Q493 299 477 299 L482 294 Q444 271 405 257
  Q431 252 475 275 L486 274 Q531 293 545 317
  Q596 254 666 220 Q624 253 612 275 L603 278 568 323
  L594 352 609 353 Q627 280 676 243 Q668 289 638 349
  L657 350 Q689 273 744 229 Q716 307 670 349
  L731 340 760 344 781 314 807 294 824 291 865 255 904 244
  L930 242 964 259 1009 269 1019 289 1046 303
  L1056 272 1038 250 994 256 Q999 238 1013 239 L970 232
  Q981 218 1035 241 L1068 239 1088 216
  Q1041 199 997 201 L964 201 945 214 952 194
  Q1011 169 1091 212 L1138 203 1128 178
  Q1046 133 990 128 L1032 125 1053 133 Q996 76 946 57
  Q1009 50 1080 121 Q1092 37 1127 37 L1140 65 V700 Z`

export function Hardscape({ poster }: { poster: string }) {
  const id = useId()
  return (
    <div className="aquarium-foreground">
      <svg viewBox="0 0 1140 700" focusable="false" aria-hidden="true">
        <defs>
          <clipPath id={id}><path d={bank} /></clipPath>
          <linearGradient id={id + '-light'} x2="0" y2="1">
            <stop stopColor="#00393e" stopOpacity=".14" />
            <stop offset=".6" stopColor="#011e25" stopOpacity=".26" />
            <stop offset="1" stopColor="#01121c" stopOpacity=".89" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${id})`} transform="translate(1140 0) scale(-1 1)">
          <image href={poster} x="-1612" y="-836" width="2752" height="1536" preserveAspectRatio="none" />
          <rect width="1140" height="700" fill={`url(#${id}-light)`} />
        </g>
      </svg>
    </div>
  )
}
