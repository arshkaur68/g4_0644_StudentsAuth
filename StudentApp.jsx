import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export default function StudentApp() {
    const navigate = useNavigate();
    const { students, getRecords, deleteRecord } = useStudentStore();

    const [search, setSearch] = useState("");
    const [searchText, setSearchText] = useState("");
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        getRecords();
    }, [getRecords]);

    function logout() {
        navigate("/login");
    }

    function addRecord() {
        navigate("/add");
    }

    function updateRecord(id) {
        navigate(`/update/${id}`);
    }

    function handleSearch() {
        setSearchText(search.trim().toLowerCase());
    }

    const filteredStudents = students.filter((student) =>
        student.name?.toLowerCase().includes(searchText) ||
        String(student.roll_number).includes(searchText)
    );

    return (
        <div className="hf bg20">
            <nav className="bg50 fxc jsb p3">
                <div>LOGO</div>
                <button onClick={logout}>Logout</button>
            </nav>

            <br></br>

            <button onClick={addRecord} className="bg50 mb1">
                Add Record
            </button>

            <div className="p2" style={{ width: "600px" }}>
                {students.length === 0 ? (
                    <p>No student records found.</p>
                ) : (
                    <div className="mt2 p2 bg70" style={{ width: "650px" }}>

                        <div
                            className="fxc jsb"
                            style={{ gap: "10px", flexWrap: "wrap" }}
                        >
                            <h3>Student Examination Results</h3>

                            <div style={{ display: "flex", gap: "8px" }}>
                                <input
                                    type="text"
                                    placeholder="Search by Name or ID"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{
                                        padding: "8px",
                                        width: "170px",
                                        borderRadius: "6px"
                                    }}
                                />

                                <button onClick={handleSearch} className="bg50">
                                    Search
                                </button>
                            </div>

                            <button onClick={addRecord} className="bg50 mb1">
                                Add Record
                            </button>
                        </div>

                        <div
                            className="fx p1 b1 br2 bg72"
                            style={{ textAlign: "left", color: "skyblue" }}
                        >
                            <span>Section</span>
                            <span>ID</span>
                            <span className="sp15">Name</span>
                            <span>Marks</span>
                            <span>Actions</span>
                        </div>

                        {filteredStudents.length === 0 ? (
                            <p>No matching student found.</p>
                        ) : (
                            filteredStudents.map((student) => (
                                <div
                                    key={student.id}
                                    className="fx p1 bg71 mt1"
                                    style={{
                                        textAlign: "center",
                                        alignItems: "center",
                                    }}
                                >
                                    <span>{student.section}</span>
                                    <span>{student.roll_number}</span>
                                    <span className="sp15">{student.name}</span>
                                    <span>{student.marks}</span>

                                    <span>
                                        <button
                                            onClick={() => updateRecord(student.id)}
                                            className="bg50 btn1"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => setDeleteId(student.id)}
                                            className="bg31 btn1 ml2"
                                        >
                                            Delete
                                        </button>
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {deleteId !== null && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "rgba(0,0,0,0.7)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        zIndex: 1000
                    }}
                >
                    <div
                        style={{
                            background: "#30283a",
                            padding: "25px",
                            borderRadius: "10px",
                            textAlign: "center",
                            color: "white"
                        }}
                    >
                        <h3>Are you sure?</h3>
                        <p>Do you want to delete this record?</p>

                        <button
                            onClick={() => {
                                deleteRecord(deleteId);
                                setDeleteId(null);
                            }}
                            className="bg31 btn1"
                        >
                            Yes, delete
                        </button>

                        <button
                            onClick={() => setDeleteId(null)}
                            className="bg50 btn1 ml2"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}