import DesignImage from "../components/DesignImage";
import { Artwork as Component2, Arrow as Component1 } from "../components/Artwork";

const backgrounds = {
  "/": "/assets/7de17.svg",
  "/works": "/assets/2-7de17.svg",
  "/works/building-elevations": "/assets/3-7de17.svg",
  "/contact": "/assets/4-7de17.svg",
} as const;

function Footer({ path }: { path: string }) {
  const background = backgrounds[path as keyof typeof backgrounds] ?? backgrounds["/"];
  return (
    <div className="bg-[#fffaf2] content-stretch flex flex-col items-start max-w-[100cqw] overflow-clip relative shrink-0 w-full z-[1]" data-node-id="4027:1377" data-name="footer#footer">
      <div className="-translate-x-1/2 absolute bottom-0 h-[58.28125cqw] left-1/2 w-[100cqw]" data-node-id="4027:1378" data-name="Component 2">
        <DesignImage alt="" className="absolute block inset-0 max-w-none size-full" src={background} />
      </div>
      <div className="grid grid-cols-[__35.418229cqw_59.373438cqw] grid-rows-[__11.634375cqw_31.060417cqw] h-[45.298438cqw] pt-[6.25cqw] px-[4.166667cqw] relative shrink-0 w-full" data-node-id="4027:1379" data-name="div.footer">
        <div className="col-1 h-[11.634375cqw] justify-self-stretch relative row-1 shrink-0" data-node-id="4027:1380" data-name="div.footer__content">
          <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-0" data-node-id="4027:1381" data-name="span.js-fade-in">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat:ExtraLight'] font-extralight justify-center leading-[0] relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-h2),2.401042cqw)] whitespace-nowrap" data-node-id="4027:1382">
              <p className="leading-[1.193] mb-0">A collective of</p>
              <p className="leading-[1.193]">interior designers.</p>
            </div>
          </div>
          <div className="absolute content-stretch flex h-[1.184896cqw] items-end left-0 right-0 top-[6.25cqw]" data-node-id="4027:1383" data-name="ul.footer__legal">
            <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal gap-[0.260417cqw] h-[1.236979cqw] items-start leading-[0] not-italic pr-[0.259896cqw] relative shrink-0 text-[#2d2926] whitespace-nowrap" data-node-id="4027:1384" data-name="li">
              <div className="flex flex-col justify-center relative shrink-0 text-[length:max(var(--fs-label),0.661458cqw)]" data-node-id="4027:1385">
                <p className="leading-[1.791]">© 2026 INTIRO, Inc.</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[length:max(var(--fs-label),0.619792cqw)]" data-node-id="4027:1386">
                <p className="leading-[1.912]">|</p>
              </div>
            </div>
            <div className="h-full relative shrink-0 w-[4.120312cqw]" data-node-id="4027:1387" data-name="li">
              <div className="absolute content-stretch flex items-start left-0 top-[-1px]" data-node-id="4027:1388" data-name="Component 3">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[0px] whitespace-nowrap" data-node-id="I4027:1388;4027:372">
                  <p className="leading-[1.835] text-[length:max(var(--fs-label),0.645833cqw)]">Privacy Policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2 content-stretch flex flex-col items-start justify-self-end relative row-1 self-start shrink-0 w-[39.114583cqw]" data-node-id="4027:1391" data-name="div.footer__details">
          <div className="content-stretch flex gap-[4.270833cqw] items-start relative shrink-0 w-full" data-node-id="4027:1392" data-name="div.footer__columns">
            <div className="relative self-stretch shrink-0 w-[5.964583cqw]" data-node-id="4027:1403" data-name="div.footer__column">
              <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.75px] right-0 top-[-1px]" data-node-id="4027:1404" data-name="strong">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-label),0.677083cqw)] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="4027:1405">
                  <p className="leading-[1.75]">Avadi</p>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[1.510417cqw]" data-node-id="4027:1406" data-name="address">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-label),0.640625cqw)] whitespace-nowrap" data-node-id="4027:1407">
                  <p className="leading-[1.85] mb-0">3/350, Ghandi Nagar,</p>
                  <p className="leading-[1.85]">Chennai - 600054</p>
                </div>
              </div>
            </div>
            <div className="relative self-stretch shrink-0 w-[6.247396cqw]" data-node-id="4027:1408" data-name="div.footer__column">
              <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.75px] right-0 top-[-1px]" data-node-id="4027:1409" data-name="strong">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-label),0.651042cqw)] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="4027:1410">
                  <p className="leading-[1.82]">Chemancheri</p>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[1.510417cqw]" data-node-id="4027:1411" data-name="address">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-label),0.645833cqw)] whitespace-nowrap" data-node-id="4027:1412">
                  <p className="leading-[1.835] mb-0">28A, Cross Road,</p>
                  <p className="leading-[1.835]">Chennai - 600119</p>
                </div>
              </div>
            </div>
            <div className="relative self-stretch shrink-0 w-[5.017708cqw]" data-node-id="4027:1413" data-name="div.footer__column">
              <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.75px] right-0 top-[-1px]" data-node-id="4027:1414" data-name="strong">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-label),0.65625cqw)] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="4027:1415">
                  <p className="leading-[1.806]">Kanchipuram</p>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.625px] right-0 top-[1.517187cqw]" data-node-id="4027:1416" data-name="address">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-label),0.651042cqw)] whitespace-nowrap" data-node-id="4027:1417">
                  <p className="leading-[1.82] mb-0">No.32, Nadesan Street,</p>
                  <p className="leading-[1.82]">Kanchipuram - 631501</p>
                </div>
              </div>
            </div>
            <div className="h-[5.46875cqw] relative shrink-0 w-[6.71875cqw]" data-node-id="4027:1418" data-name="div.footer__column">
              <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.75px] right-0 top-[-1px]" data-node-id="4027:1419" data-name="strong">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#2d2926] text-[length:max(var(--fs-label),0.671875cqw)] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="4027:1420">
                  <p className="leading-[1.764]">Connect</p>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[1.523438cqw]" data-node-id="4027:1421" data-name="ul">
                <div className="content-stretch flex flex-col items-start pb-[0.75px] relative shrink-0 w-full" data-node-id="4027:1422" data-name="li">
                  <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="4027:1423" data-name="Component 3">
                    <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] min-w-px not-italic relative text-[#2d2926] text-[0px]" data-node-id="I4027:1423;4027:382">
                      <p className="leading-[1.865] text-[length:max(var(--fs-label),0.635417cqw)]">Info@Intrio.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex gap-[0.520833cqw] items-start left-0 right-0 top-[3.320312cqw]" data-node-id="4027:1426" data-name="ul#menu-social-menu">
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="4027:1427" data-name="li.menu-item">
                  <div className="content-stretch flex items-start pb-[0.15625cqw] relative shrink-0" data-node-id="4027:1428" data-name="a">
                    <Component2 className="relative shrink-0 size-[0.833333cqw]" variant="3" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="4027:1430" data-name="li.menu-item">
                  <div className="content-stretch flex items-start pb-[0.15625cqw] relative shrink-0" data-node-id="4027:1431" data-name="a">
                    <Component2 className="relative shrink-0 size-[0.833333cqw]" variant="4" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="4027:1433" data-name="li.menu-item">
                  <div className="content-stretch flex items-start pb-[0.15625cqw] relative shrink-0" data-node-id="4027:1434" data-name="a">
                    <Component2 className="relative shrink-0 size-[0.833333cqw]" variant="5" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="4027:1436" data-name="li.menu-item">
                  <div className="content-stretch flex items-start pb-[0.15625cqw] relative shrink-0" data-node-id="4027:1437" data-name="a">
                    <Component2 className="h-[0.828438cqw] relative shrink-0 w-[0.833333cqw]" variant="6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-1 content-stretch flex flex-col h-[23.958333cqw] items-start justify-self-start py-[2.604167cqw] relative row-2 self-start shrink-0 w-[93.177083cqw]" data-node-id="4027:1453" data-name="div.footer__logo:margin">
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Brand'] h-[22.395833cqw] justify-center leading-[0] left-0 not-italic right-0 text-[27.604167cqw] text-black text-center top-[13.794271cqw]" data-node-id="4043:4276">
            <p className="leading-[0.074]">INTIRO</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
