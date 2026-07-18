import { useState, useEffect } from "react";
import { useApplicants } from "@/context/ApplicantsContext";
import { IconPlus, IconList, IconMessage, IconUsers, IconSettings, IconSearch, IconFilter, IconDownload, IconVideo, IconCalendar, IconX, IconGripVertical } from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";
import {
    DndContext,
    closestCorners,
    pointerWithin,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors,
    DragOverlay,
    useDroppable,
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    verticalListSortingStrategy,
    useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// --- Sortable Item Component ---
function SortableItem({ applicant, onClick }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: applicant.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
    };


    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing hover:shadow-md transition-all mb-3 group relative"
        >
            {/* Clickable Area Overlay */}
            <div onClick={onClick} className="absolute inset-0 z-0"></div>

            <div className="flex justify-between items-start mb-3 relative z-10 pointer-events-none">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                        {applicant.avatar ? <img src={applicant.avatar} className="rounded-full" /> : "👤"}
                    </div>
                    <div>
                        <div className="font-bold text-gray-800 text-sm">{applicant.name}</div>
                        <div className="text-xs text-gray-500">{applicant.role}</div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center text-xs text-gray-500 border-t border-gray-100 pt-3 mt-2 relative z-10 pointer-events-none">
                <span>{applicant.applied}</span>
                <span className="font-medium text-blue-600 group-hover:underline">View Details</span>
            </div>
        </div>
    );
}

// --- Column Component (Now Droppable) ---
function KanbanColumn({ id, title, applicants, count, color }) {
    const { setNodeRef } = useDroppable({ id });
    const navigate = useNavigate();

    return (
        <div
            ref={setNodeRef}
            className="flex-1 min-w-[280px] bg-gray-50/50 rounded-xl flex flex-col h-[calc(100vh-200px)]"
        >
            {/* Column Header */}
            <div className={`p-4 border-b-2 ${color} bg-white rounded-t-xl sticky top-0 z-10`}>
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-[#111827] flex items-center gap-2">
                        {title}
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">{count}</span>
                    </h3>
                    <button className="text-gray-400 hover:text-gray-600">
                        <IconSettings size={16} />
                    </button>
                </div>
            </div>

            {/* Droppable Area */}
            <div className="flex-1 p-3 overflow-y-auto">
                <SortableContext
                    items={applicants.map(app => app.id)}
                    strategy={verticalListSortingStrategy}
                >
                    {applicants.map((applicant) => (
                        <SortableItem
                            key={applicant.id}
                            applicant={applicant}
                            onClick={() => navigate(`/applicants/details/${applicant.id.toString().replace('app-', '')}`)}
                        />
                    ))}
                </SortableContext>
                {applicants.length === 0 && (
                    <div className="h-full border-2 border-dashed border-gray-100 rounded-lg flex items-center justify-center text-gray-300 text-sm">
                        Empty
                    </div>
                )}
            </div>
        </div>
    );
}


export default function Applicants() {
    const navigate = useNavigate();
    const { jobId } = useParams();
    const { applicants: mockApplicants, setApplicants: setMockApplicants } = useApplicants();

    const loggedUser = localStorage.getItem("user");
    const userSession = loggedUser ? JSON.parse(loggedUser) : null;

    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            setLoading(true);
            try {
                let url;
                if (jobId) {
                    url = `http://localhost:4000/api/applications/job/${jobId}`;
                } else {
                    const userString = localStorage.getItem("user");
                    if (!userString) {
                        setLoading(false);
                        return;
                    }
                    const loggedUser = JSON.parse(userString);
                    url = `http://localhost:4000/api/applications/company/${loggedUser.id}`;
                }

                const res = await fetch(url);
                if (res.ok) {
                    const data = await res.json();

                    // Map Real Database Data to Kanban Format
                    const mappedData = data.map(app => ({
                        id: `app-${app.id}`,
                        realId: app.id,
                        name: app.user?.userName || "Applicant",
                        role: `${app.job?.title || 'Unknown Role'} (Exp: ${app.experience || 'N/A'})`,
                        applied: new Date(app.createdAt).toLocaleDateString(),
                        status: ["Pending"].includes(app.status) ? "New" : app.status,
                        avatar: null,
                        email: app.user?.email,
                    }));

                    setApplicants(mappedData);
                }
            } catch (error) {
                console.error("Failed to fetch applicants:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchApplicants();
    }, [jobId, mockApplicants]);

    // DnD Sensors
    const sensors = useSensors(
        useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
        useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } })
    );

    // Columns Configuration (Moved up for reference)
    const columns = [
        { id: 'New', title: 'New Applied', color: 'border-blue-500' },
        { id: 'Review', title: 'Screening', color: 'border-yellow-500' },
        { id: 'Interview', title: 'Interview', color: 'border-purple-500' },
        { id: 'Rejected', title: 'Rejected', color: 'border-red-500' },
    ];

    // DnD Handler
    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        const activeApplicant = applicants.find(a => a.id === activeId);

        // Helper: Is ID a Column?
        const isColumn = (id) => columns.some(col => col.id === id);

        // Find container (Status) for 'over'
        const findContainer = (id) => {
            if (isColumn(id)) return id;
            const item = applicants.find(a => a.id === id);
            return item ? item.status : null;
        };

        const activeContainer = activeApplicant.status;
        const overContainer = findContainer(overId);

        if (!activeContainer || !overContainer) return;

        // Condition 1: Moving between different columns
        if (activeContainer !== overContainer) {
            setApplicants((items) => {
                return items.map(item => {
                    if (item.id === activeId) {
                        return { ...item, status: overContainer };
                    }
                    return item;
                });
            });

            // Persist the status change in the database immediately
            if (activeApplicant.realId) {
                fetch(`http://localhost:4000/api/applications/status/${activeApplicant.realId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: overContainer })
                }).catch(err => console.error("Failed to update status:", err));
            }
        }

        // Condition 2: Reordering within same column
        else if (activeContainer === overContainer && activeId !== overId) {
            setApplicants((items) => {
                const oldIndex = items.findIndex((i) => i.id === activeId);
                const newIndex = items.findIndex((i) => i.id === overId);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const sidebarItems = [
        { icon: <IconPlus size={20} />, label: "Post a Job", path: "/post-job", active: false },
        { icon: <IconList size={20} />, label: "Manage Jobs", path: "/manage-jobs", active: false },
        { icon: <IconUsers size={20} />, label: "Applicants", path: "/applicants", active: true },
        { icon: <IconMessage size={20} />, label: "Messages", path: "/messages", active: false },
        { icon: <IconSettings size={20} />, label: "Settings", path: "/settings", active: false },
    ];

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex font-sans overflow-hidden">

            {/* 🔹 SIDEBAR */}
            <aside className="w-80 bg-white border-r border-[#E5E7EB] px-6 py-8 hidden md:block sticky top-0 h-screen">
                <div className="flex items-center justify-center lg:justify-start lg:px-8 mb-12">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
                        {userSession?.name?.charAt(0) || "C"}
                    </div>
                    <h1 className="hidden lg:block ml-4 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">{userSession?.name || "Company Dashboard"}</h1>
                </div>                <nav className="space-y-2">
                    {sidebarItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 group ${item.active ? "bg-[#EFF6FF] text-[#2563EB]" : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1F2937]"}`}
                        >
                            <span className={item.active ? "text-[#2563EB]" : "text-[#9CA3AF] group-hover:text-[#1F2937]"}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* 🔹 MAIN CONTENT */}
            <main className="flex-1 px-8 py-8 h-screen flex flex-col overflow-hidden">

                <header className="mb-6 flex justify-between items-center shrink-0">
                    <div>
                        <h1 className="text-3xl font-bold text-[#111827] tracking-tight">Board</h1>
                        <p className="text-[#6B7280] text-sm mt-1">Drag and drop to manage candidate pipelines.</p>
                    </div>
                    {/* Search/Filter UI would go here */}
                </header>

                {/* KANBAN BOARD */}
                <DndContext
                    sensors={sensors}
                    collisionDetection={pointerWithin}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex gap-6 h-full overflow-x-auto pb-4 items-start">
                        {columns.map(col => (
                            <KanbanColumn
                                key={col.id}
                                id={col.id}
                                title={col.title}
                                color={col.color}
                                applicants={applicants.filter(a => a.status === col.id)}
                                count={applicants.filter(a => a.status === col.id).length}
                            />
                        ))}
                    </div>
                </DndContext>

            </main>
        </div>
    );
}
