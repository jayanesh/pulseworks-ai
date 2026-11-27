import Card from './Card';

function Watches(){
    return(
        <>
        <div className="parent-container">
            <h1>Watches</h1>
            <div>
            <div className="child-container">
                <Card name="Casio" image="https://www.casio.com/content/experience-fragments/casio/locales/in/en/common/header/master/_jcr_content/root/responsivegrid/visual_header_copy_c/globalContainer/globalItem1/tab/item_1719898613185/content_panel_list/content_panel_202407021533413871/image.casiocoreimg.png/1723533885342/ecb-2000dc-1a.png" price="10000" />
                <Card name="Timex" image="https://www.pngkey.com/png/full/21-214535_timex-watches-for-men.png" price="15000" />
                <Card name="Titan" image="https://www.swisstimehouse.com/img/p/1/2/6/1/1/2/126112.jpg" price="12000" />
            </div>
        </div>
        </div>
        </>
    );
}

export default Watches;
