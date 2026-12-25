/** Brand colors (also used by the header). */
export const BRAND = {
  navy: "#0B2D5B",
  royal: "#1E63C6",
  red: "#E31837",
  light: "#F4F6FA",
  slate: "#4B5563",
} as const;

/**
 * Logo mark: star, rising bars and flag stripes. Traced from the brand artwork,
 * so the paths and the three fills below are the logo itself, not theme colors.
 * public/favicon.svg carries the same paths; keep the two in sync.
 */
const MARK = {
  navy: "#032755",
  blue: "#056DE3",
  red: "#C01231",
  star: "M95.5 4L113.2 47.7L148 48.6L103 65.2L93.4 37.4L75.8 66.4L44 68L66.2 84.5L54.4 106.8L65.6 102.6L66.6 108.7L22 139.8L48.3 89.2L6 58.2L66.7 52.7Z",
  bars: "M70.8 130L70.8 101.9Q70.8 99.7 73 99.7L90.8 99.7Q93 99.7 93 101.9L93 130ZM98.8 129.6L98.8 86.9Q98.8 84.7 101 84.7L119.5 84.7Q121.7 84.7 121.7 86.9L121.7 127.8ZM126.8 127L126.8 69.9Q126.8 67.7 129 67.7L149 67.7Q151.2 67.7 151.2 69.9L151.2 120.6Q140 124.6 126.8 127ZM156 117.6L156 51.4Q156 49.2 158.2 49.2L177 49.2Q179.2 49.2 179.2 51.4L179.2 101.4Q170.5 110.5 156 117.6Z",
  stripes:
    "M4 171C5.3 169.1 9.6 162.3 12 159.3C14.4 156.3 14.3 155.8 18.3 153.2C22.3 150.6 31.2 145.7 35.8 143.5C40.4 141.3 41 141.4 46 140.2C51 139 55.1 137.1 65.5 136.2C75.9 135.3 97.9 135.2 108.3 134.5C118.7 133.8 122.4 132.8 127.8 131.8C133.2 130.8 136.5 129.9 140.5 128.7C144.5 127.5 146.8 127 151.7 124.7C156.6 122.4 165.3 117.8 169.7 115C174 112.2 175.5 110.3 177.8 107.7C180.2 105.1 182.8 100.6 183.8 99.2L184.3 101.7C184.1 102.9 184.2 105.7 182.8 108.8C181.4 111.9 179 116.6 175.7 120.3C172.4 124 167.5 127.9 163 130.8C158.5 133.8 153.4 136 148.7 138C144 140 140.7 141.4 134.7 143C128.7 144.6 122.8 146.9 112.8 147.8C102.8 148.7 84.2 147.8 74.8 148.3C65.4 148.8 63.6 149.2 56.2 150.8C48.8 152.5 39.2 154.8 30.5 158.2C21.8 161.6 8.4 168.9 4 171ZM44.7 171.8C46.8 170.7 52.1 167.2 57 165.3C61.9 163.5 65.3 161.8 74 160.7C82.7 159.6 98.8 160.3 109.3 159C119.8 157.7 130 154.8 137 152.7C144 150.6 147.1 148.7 151.2 146.7C155.3 144.7 157.9 142.9 161.3 140.7C164.7 138.4 168.4 136.1 171.7 133.2C175 130.3 179.7 125.1 181.3 123.5C180.8 125.3 180.3 129.9 178 134C175.8 138.1 172.2 143.5 167.8 147.8C163.4 152.1 157.5 156.4 151.5 159.8C145.5 163.3 137.9 166.4 131.8 168.5C125.7 170.6 119 171.6 114.7 172.3C110.4 173 117.5 172.9 105.8 172.8C94.1 172.7 54.9 172 44.7 171.8Z",
};

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 190 177" className={className} aria-hidden="true" focusable="false">
      <path fill={MARK.navy} d={MARK.star} />
      <path fill={MARK.blue} d={MARK.bars} />
      <path fill={MARK.red} d={MARK.stripes} />
    </svg>
  );
}

/** Full logo: mark, two-tone name and optional tagline. */
export function BrandLogo({ tagline = true }: { tagline?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 max-[359px]:gap-1.5">
      <BrandMark className="h-10 w-auto shrink-0 max-[359px]:h-8 sm:h-12 xl:h-14" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-xl font-extrabold tracking-tight max-[359px]:text-[1.0625rem] sm:text-2xl">
          <span style={{ color: BRAND.navy }}>US Account </span>
          <span style={{ color: BRAND.royal }}>Guide</span>
        </span>
        {tagline ? (
          <span
            className="mt-1 hidden whitespace-nowrap font-display text-xs font-medium sm:block"
            style={{ color: BRAND.slate }}
          >
            Your Guide to Smarter Financial Decisions.
          </span>
        ) : null}
      </span>
    </span>
  );
}
