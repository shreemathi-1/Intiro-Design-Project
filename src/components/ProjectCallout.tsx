import DesignImage from "../components/DesignImage";

const imgBamoHomeBreak001920X1280Jpg = "/assets/888ff.png";

function ProjectCallout({ onContact = false }: { onContact?: boolean }) {
  return (
    <div className="bg-[#2d2926] content-stretch flex flex-col items-start py-[10.416667cqw] relative shrink-0 w-full" data-node-id="4027:1366" data-name="section.section">
      <div className="absolute bg-[#2d2926] content-stretch flex flex-col inset-0 items-start justify-center" data-node-id="4027:1367" data-name="div.image">
        <div className="flex-[1_0_0] min-h-px opacity-50 relative w-full" data-node-id="4027:1368" data-name="BAMO_Home_Break_00-1920x1280.jpg">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <DesignImage alt="" className="absolute h-[216.58%] left-0 max-w-none top-[-58.29%] w-full" src={imgBamoHomeBreak001920X1280Jpg} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center px-[2.604167cqw] relative shrink-0 w-full" data-node-id="4027:1369" data-name="div.content">
        <div className="content-stretch flex flex-col gap-[1.015625cqw] items-center max-w-[20.833333cqw] min-w-[20.833333cqw] relative shrink-0" data-node-id="4027:1370" data-name="div.content__inner">
          <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-node-id="4027:1371" data-name="h2.js-fade-in">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[length:max(var(--fs-h3),2.041667cqw)] text-center text-white whitespace-nowrap" data-node-id="4027:1373">
              <p className="leading-[1.173]">{` Start Your Project`}</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="4027:1374" data-name="h3.js-fade-in">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#fffaf2] text-[length:max(var(--fs-lead),1.432292cqw)] text-center whitespace-nowrap" data-node-id="4027:1375">
              <p className="leading-[1.418] mb-0">Together, we’ll create</p>
              <p className="leading-[1.418]">{`something extraordinary. `}</p>
            </div>
          </div>
          <a href={onContact ? "#new-project" : "/contact"} className="content-stretch flex items-start justify-center pb-[1.5px] relative shrink-0" data-node-id="4027:1376" data-name="Component 5">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fffaf2] text-[0px] text-center tracking-[1.68px] uppercase whitespace-nowrap" data-node-id="I4027:1376;4027:406">
              <p className="leading-[1.97] text-[length:max(var(--fs-label),0.6875cqw)]">Contact Us</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCallout;
