import DesignImage from "./DesignImage";

const artwork = ["17291.svg", "0463f.svg", "38cdd.svg", "cd888.svg", "a854a.svg", "1f8fa.svg"];

export function Artwork({ className, variant = "1" }: { className?: string; variant?: string }) {
  return <div className={className}><DesignImage alt="" className="absolute inset-0 block size-full max-w-none" src={`/assets/${artwork[Number(variant) - 1]}`} /></div>;
}

export function Arrow({className}: {className?: string; variant?: string}) { return <div className={className}><DesignImage alt="" className="absolute inset-0 size-full max-w-none" src="/assets/dbea5.svg" /></div>; }
