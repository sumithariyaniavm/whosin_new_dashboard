import { Fragment } from "react"
import PageTitle from "../../layouts/PageTitle"
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { postRequest } from "../../../services/Utils";


const filterObj = {
    name: "",
    email: "",
    phone: "",
    supplierType: "",
    status: "",
    createdAt: "",
};


function SupplierManagement() {
    const [sortConfig, setSortConfig] = useState({ key: 'category', direction: 'ascending' });

    const [resetSearch, setResetSearch] = useState(false);
    const [data, setData] = useState([]);
    const [filterActive, setFilterActive] = useState(false);
    const [loader, setLoader] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [selectedItems, setselectedItems] = useState([]);


    const [sort, setsort] = useState("createdAt");
    const [sortOrder, setsortOrder] = useState("desc");


    const [currentFPage, setCurrentFPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, setTotalPage] = useState(0);
    const [sizePerPageOrg, setSizePerPage] = useState(10);
    const [image, setImage] = useState("");
    const [openLightbox, setOpenLightBox] = useState(false);


    const [model, setModel] = useState(false);
    const [filter, setFilter] = useState({ ...filterObj });

    const sortData = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        const sortedData = [...data].sort((a, b) => {
            if (a[key] < b[key]) {
                return direction === 'ascending' ? -1 : 1;
            }
            if (a[key] > b[key]) {
                return direction === 'ascending' ? 1 : -1;
            }
            return 0;
        });
        setData(sortedData);
        setSortConfig({ key, direction });
    };

    const businessManagment = async (filterArgs = [], resetFilter = false) => {
        setLoader(true);
        const payload = {
            limit: sizePerPageOrg,
            page: currentPage,
            sortField: sort,
            sortOrder: sortOrder,
        };


        if (filterArgs?.length) {
            payload.filterArgs = filterArgs;
        } else {
            if (searchText && resetSearch === false) {


                // remove + from search text
                const searchTextNew = searchText.replace(/\+/g, '');
                payload.search = searchTextNew.trim();
            }
        }
        if (filterActive && !filterArgs?.length && !resetFilter) {
            payload.filterArgs = fetchFilter()
        }
        try {
            const response = await postRequest(`rayna/supplier/list`, payload);
            const data = response.data;
            if (resetSearch) {
                setResetSearch(false);
            }
            setTotalPage(data.total);
            setCurrentFPage(data.page);
            setData(data.suppliers);
        } catch (error) {
            console.error("Failed to fetch data:", error);
        } finally {
            setLoader(false);
        }
    };

    useEffect(() => {
        businessManagment();
    }, []);


    return (
        <Fragment>
            <PageTitle activeMenu="Supplier List" motherMenu="Suppliers" />
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header">
                            <h4 className="card-title">Supplier List</h4>
                            <Link to="/add-supplier" className="btn btn-primary btn-sm">Add Supplier</Link>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <div className="dataTables_wrapper no-footer">
                                    <table id="projectlist" className="display dataTable no-footer">
                                        <thead>
                                            <tr>
                                                <th className="sorting c-pointer" onClick={() => sortData('index')} style={{ width: '150px' }}> SN. </th>
                                                <th className="sorting c-pointer" onClick={() => sortData('name')} style={{ width: '300px' }}>Supplier Name</th>
                                                <th className="sorting c-pointer" onClick={() => sortData('email')} style={{ width: '200px' }}>Email</th>
                                                <th className="sorting c-pointer" onClick={() => sortData('supplierType')} style={{ width: '200px' }}>Supplier Type</th>
                                                <th className="sorting c-pointer" onClick={() => sortData('vat')} style={{ width: '200px' }}>Vat</th>
                                                <th className="sorting c-pointer" onClick={() => sortData('createdAt')} style={{ width: '200px' }}>Created Date</th>
                                                {/* <th className="sorting c-pointer" onClick={() => sortData('progress')} style={{ width: '200px' }}>Progress</th> */}
                                                <th className="sorting c-pointer" style={{ width: '200px' }}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.map((item, index) => (
                                                <tr key={index} style={{ borderBottom: "1px solid rgba(82, 79, 79, 0.3)" }}>
                                                    <td className="sorting_1"> {index}</td>
                                                    <td>{item?.name}</td>
                                                    <td>{item?.email}</td>
                                                    <td>{item?.supplierType}</td>
                                                    <td>{item?.vat}</td>
                                                    <td>{item?.createdAt}</td>
                                                    <td>
                                                        <div className="d-flex">
                                                            <Link to="#" className="btn btn-primary shadow btn-xs sharp me-1"><i className="fa fa-pencil" /></Link>
                                                            <Link to="#" className="btn btn-danger shadow btn-xs sharp"><i className="fa fa-trash" /></Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <div className="d-sm-flex text-center justify-content-between align-items-center mb-3">
                                        <div className="mb-sm-0 mb-3 dataTables_info pt-0">
                                            <p className="mb-0 text-black"> Showing 1 to 10 of 12 entries</p>
                                        </div>
                                        <nav className="dataTables_paginate paging_simple_numbers mb-0">
                                            <ul className="pagination pagination-circle">
                                                <li className="page-item page-indicator"> <Link className="page-link" to={"#"}> <i className="fa fa-angle-double-left" /></Link> </li>
                                                <li className="page-item active"><Link className="page-link" to={"#"}>1</Link> </li>
                                                <li className="page-item"><Link className="page-link" to={"#"}>2</Link></li>
                                                <li className="page-item page-indicator"> <Link className="page-link" to={"#"}> <i className="fa fa-angle-double-right" /></Link> </li>
                                            </ul>
                                        </nav>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}

export default SupplierManagement