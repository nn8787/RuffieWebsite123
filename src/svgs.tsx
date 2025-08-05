export const CrossIcon = ({ onClick }: { onClick: () => void }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 30 30" fill="none" onClick={onClick}>
    <path
      d="M15.999 13.1153L22.5987 6.51562L24.4843 8.40124L17.8846 15.0009L24.4843 21.6005L22.5987 23.4861L15.999 16.8865L9.3993 23.4861L7.51367 21.6005L14.1134 15.0009L7.51367 8.40124L9.3993 6.51562L15.999 13.1153Z"
      fill="#fff"
    />
  </svg>
);

export const ChevronUp = ({ fill, weight }: { fill?: string; weight?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="10" viewBox="0 0 17 10" fill="none">
    <path d="M0.898315 9.29688L8.83052 1.36467L16.4322 8.96637" stroke={fill || "white"} strokeWidth={weight || "1.5"} />
  </svg>
);

export const ChevronDown = ({ fill, weight }: { fill?: string; weight?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="11" viewBox="0 0 17 11" fill="none">
    <path d="M0.898315 1.36328L8.83052 9.29548L16.4322 1.69379" stroke={fill || "white"} strokeWidth={weight || "1.5"} />
  </svg>
);

export const TelegramIcon = ({ fill, width, height }: { fill?: string; width?: string; height?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={width || "40"} height={height || "40"} viewBox="0 0 44 44" fill="none">
    <path
      d="M38.5 9.16797L3.66666 22.918L16.5 24.7513M38.5 9.16797L33.9167 36.668L16.5 24.7513M38.5 9.16797L16.5 24.7513M16.5 24.7513V34.8346L22.4565 28.8268"
      stroke={fill || "black"}
      strokeWidth="2.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width="30px" height="30px">
    <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z" />
  </svg>
);

export const XIcon = ({ fill, width, height }: { fill?: string; width?: string; height?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={width || "32"} height={height || "32"} viewBox="0 0 32 32" fill="none">
    <path
      d="M18.979 13.55L30.6355 0H27.873L17.752 11.765L9.66799 0H0.343994L12.5685 17.791L0.343994 32H3.10649L13.795 19.5758L22.332 32H31.656L18.9782 13.55H18.979ZM15.1955 17.9475L13.9567 16.176L4.10174 2.0795H8.34474L16.2975 13.456L17.536 15.2275L27.8742 30.015H23.6317L15.1955 17.9482V17.9475Z"
      fill={fill || "black"}
    />
  </svg>
);

export const CurvedArrow = ({ fill }: { fill?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="176" height="115" viewBox="0 0 176 115" fill="none">
    <path
      d="M176 115L174.558 97.7396L160.331 107.619L176 115ZM0.769457 3.48218C39.6661 9.53229 69.1279 17.9298 94.897 33.231C120.66 48.5285 142.849 70.7966 167.074 104.776L169.517 103.035C145.15 68.8565 122.674 46.2355 96.4287 30.6514C70.1895 15.0711 40.2997 6.59477 1.23054 0.517823L0.769457 3.48218Z"
      fill={fill || "black"}
    />
  </svg>
);

export const CurvedRightArrow = ({ fill }: { fill?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="176" height="115" viewBox="0 0 176 115" fill="none">
    <path
      d="M0 115L1.44229 97.7396L15.6691 107.619L0 115ZM175.231 3.48218C136.334 9.53229 106.872 17.9298 81.103 33.231C55.3401 48.5285 33.1511 70.7966 8.92555 104.776L6.4828 103.035C30.8499 68.8565 53.3259 46.2355 79.5713 30.6514C105.811 15.0711 135.7 6.59477 174.769 0.517823L175.231 3.48218Z"
      fill={fill || "black"}
    />
  </svg>
);
