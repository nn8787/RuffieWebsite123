import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import classNames from "classnames";
import { useEffect, useRef, useState } from "react";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

declare global {
  interface CanvasRenderingContext2D {
    roundRect(x: number, y: number, w: number, h: number, r: number): void;
  }
}

// Add `roundRect` method for border-radius
CanvasRenderingContext2D.prototype.roundRect = function (x: number, y: number, w: number, h: number, r: number) {
  if (w < 2 * r) r = w / 2;
  if (h < 2 * r) r = h / 2;
  this.moveTo(x + r, y);
  this.arcTo(x + w, y, x + w, y + h, r);
  this.arcTo(x + w, y + h, x, y + h, r);
  this.arcTo(x, y + h, x, y, r);
  this.arcTo(x, y, x + w, y, r);
  this.closePath();
};

// Custom plugin to display percentages with styles
const percentagePlugin = {
  id: "percentagePlugin",
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  afterDraw(chart: any) {
    const { ctx, data } = chart;
    const total = data.datasets[0].data.reduce((acc: number, value: number) => acc + value, 0);

    chart.data.datasets[0].data.forEach((value: number, index: number) => {
      const percentage = ((value / total) * 100).toFixed(0) + "%";
      const meta = chart.getDatasetMeta(0).data[index];

      // Calculate position for the outer border's center
      const { startAngle, endAngle } = meta;
      const angle = (startAngle + endAngle) / 2; // Midpoint of the arc
      const outerRadius = meta.outerRadius; // Use the outer radius of the segment
      const x = chart.width / 2 + Math.cos(angle) * (outerRadius + 0); // Offset position outward
      const y = chart.height / 2 + Math.sin(angle) * (outerRadius + 0);

      // Styles for the text and background
      const verticalPadding = 12; // Vertical padding
      const horizontalPadding = 15; // Horizontal padding
      const fontSize = 12;
      const textWidth = ctx.measureText(percentage).width + horizontalPadding * 2;
      const textHeight = fontSize + verticalPadding * 2;

      // Draw rounded rectangle (background + border)
      ctx.fillStyle = "white"; // Background color
      ctx.strokeStyle = "black"; // Border color
      ctx.lineWidth = 1; // Border width
      ctx.beginPath();
      ctx.roundRect(x - textWidth / 2, y - textHeight / 2, textWidth, textHeight, textHeight / 2); // Full border radius
      ctx.fill();
      ctx.stroke();

      // Draw the percentage text
      ctx.fillStyle = "black"; // Text color
      ctx.font = `bold ${fontSize}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(percentage, x, y); // Draw the percentage text
    });
  },
};

const data = {
  labels: [],
  datasets: [
    {
      label: "Tokenomics",
      data: [25, 20, 20, 20, 10, 5],
      backgroundColor: ["#FFB339", "#FFFFFF", "#DCDCDC", "#FFEFD9", "#000000", "#ED3F0A"],
      borderColor: ["#000"],
      borderWidth: 1.5,
      hoverOffset: 16,
    },
  ],
};

const options = {
  responsive: true,
  layout: {
    padding: {
      top: 30, // Top padding
      bottom: 30, // Bottom padding
      left: 30, // Left padding
      right: 30, // Right padding
    },
  },
  plugins: {
    legend: {
      position: "top" as const,
    },
    tooltip: {
      enabled: false, // Disable default tooltip (optional)
    },
  },
};

const labels = [
  { name: "Community rewards", color: "#FFB339" },
  { name: "Infrastructure development", color: "#FFFFFF" },
  { name: "PRESALE", color: "#DCDCDC" },
  { name: "Marketing & Partnerships", color: "#FFEFD9" },
  { name: "LIQUIDITY", color: "#000000" },
  { name: "TEAM", color: "#ED3F0A" },
];

const Tokenomics = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsAnimated(true);
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    const currentSectionRef = sectionRef.current;
    if (currentSectionRef) {
      observer.observe(currentSectionRef);
    }

    return () => {
      if (currentSectionRef) {
        observer.unobserve(currentSectionRef);
      }
    };
  }, []);
  return (
    <div id="tokenomics" className="border-b-2 border-black bg-white">
      <div
        className="relative w-full sm:max-w-[570px] md:max-w-[670px] lg:max-w-[900px] xl:max-w-[1120px] mx-auto pt-5 md:pt-20 md:mb-[120px] mb-20 px-5 lg:px-0"
        ref={sectionRef}
      >
        <p className="text-dark-brown text-lg md:text-2xl font-bold relative top-9 md:top-auto custom-hagrid">It’s always about that</p>
        <h2 className="heading-token text-border">TOKENOMICS</h2>
        <div className="h-[75px] sm:h-[100px] md:h-[130px] lg:h-[190px] xl:h-[230px] flex justify-center">
          <div
            className={classNames("absolute", {
              "tokenomics-cat": isAnimated,
            })}
          >
            <img
              src="/images-v2/tokenomics/character.gif"
              className="w-[340px] h-[200px] sm:w-[560px] sm:h-[250px] md:w-[630px] md:h-[320px] lg:w-[730px] lg:h-[420px] xl:w-[785px] xl:h-[462px] object-contain"
              width={785}
              height={462}
            />
          </div>
        </div>
        <div className="relative z-10 bg-secondary bg-tokenomics-bg bg-cover border-[3px] border-black rounded-[50px] lg:rounded-[100px] w-full xl:min-h-[700px] pb-5">
          <div className="py-7 md:py-11 pb-2">
            <div className="overflow-hidden rounded-full mx-2">
              <div className="strip flex items-center gap-8">
                {Array.from({ length: 12 }).map((_, index) => (
                  <span key={index} className="text-base sm:text-lg md:text-2xl custom-hagrid text-yellowish text-border-black">
                    Tokenomics
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-full h-full max-w-[486px] max-h-[486px]">
              <Doughnut data={data} options={options} plugins={[percentagePlugin]} />
            </div>
          </div>
          <div className="flex gap-3 md:gap-5 flex-wrap justify-center mt-5 md:mt-10 w-full max-w-[723px] mx-auto">
            {labels.map((label, index) => (
              <span
                key={index}
                className={classNames("text-black text-sm md:text-lg custom-hagrid font-bold border-2 border-black px-4 py-1 rounded-full", {
                  "text-white": label.color === "#000000" || label.color === "#ED3F0A",
                })}
                style={{ backgroundColor: label.color }}
              >
                {label.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tokenomics;
