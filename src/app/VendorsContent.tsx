import VendorList from "../ducks/vendors/VendorList";
import VendorEditor from "../ducks/vendors/VendorEditor";

const VendorsContent = () => {

    return (
        <div className="mt-3">
            <h2>C/L Vendor Maintenance</h2>
            <div className="row gx-5">
                <div className="col-6">
                    <VendorList />
                </div>
                <div className="col-6">
                    <VendorEditor />
                </div>
            </div>
        </div>
    )
}

export default VendorsContent;
