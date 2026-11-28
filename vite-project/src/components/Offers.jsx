import LongCard from './LongCard';

function Offers() {
    return (
        <>
        <div className="parent-container">
            <h1>Offers</h1>
            <div className="child-container">
                <LongCard name="Creatine" image="https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/j/m/s/creatine-micronised-creatine-monohydrate-lab-tested-enhanced-original-imahsdmtbakc8dt3.jpeg?q=70" offer="40" />
                <LongCard name="Step Ladder" image="https://rukminim2.flixcart.com/image/312/312/xif0q/step-ladder/1/g/s/no-102-no-mstl-9f9s-pc11-150-9-doodad-original-imahh3fjq6ytjbbx.jpeg?q=70" offer="25" />
                <LongCard name="Electrical Cable" image="https://rukminim2.flixcart.com/image/612/612/xif0q/electrical-wire/m/q/z/2-5sqmm-pvc-insulated-copper-wire-90-16-2-5-akia-kables-0-9-original-imahsuxygzjuzaxe.jpeg?q=70" offer="20" />
            </div>
        </div>
        </>
    )
}

export default Offers;