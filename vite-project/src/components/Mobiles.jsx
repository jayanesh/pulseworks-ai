import Card from './Card';

function Mobiles() {
    return (
        <>
        <div className="parent-container">
            <h1>Mobiles</h1>
            <div className="child-container">
                <Card name="iPhone 13" image="https://pngimg.com/d/iphone_13_PNG18.png" price="100000" />
                <Card name="Galaxy s26" image="https://images.vodafone.co.uk/gbnnsauqav4t/2RvGgDYnH8Ziw5ToZ3svfo/cef3830d6e1f3e9fbce78df180583546/Samsung_Galaxy_S26_Ultra_cobalt_violet-full-product-front-600.png" price="120000" />
                <Card name="Vivo x200" image="https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731663031362/b38cc4e755f53ec881c73a6d97b4c0d1.png" price="125000" />
            </div>
        </div>
        </>
    )
}

export default Mobiles;