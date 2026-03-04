import { useState, useEffect } from 'react';
import { Pencil, Image as ImageIcon, Navigation, Plus, Trash2 } from 'lucide-react';
import { collection, getDocs, doc, setDoc, deleteDoc, addDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import EditorModal from '../../components/admin/EditorModal';
import styles from './Dashboard.module.css';

const SCHEMA = {
    services: [
        { name: 'title', label: 'Service Title', type: 'text', required: true },
        { name: 'description', label: 'Short Description', type: 'text', required: true },
        { name: 'icon', label: 'Icon Name (e.g. Activity, HeartPulse)', type: 'text', required: true },
        { name: 'image', label: 'Cover Image URL', type: 'text', required: true },
        { name: 'price', label: 'Subsidized Price', type: 'text', required: true },
        { name: 'originalPrice', label: 'Original Price', type: 'text', required: true },
        { name: 'longDescription', label: 'Long Description (Details Page)', type: 'textarea', required: true },
        { name: 'benefits', label: 'Benefits (Comma separated)', type: 'textarea', required: false }
    ],
    gallery: [
        { name: 'url', label: 'Image URL', type: 'text', required: true },
        { name: 'alt', label: 'Alt Text / Caption', type: 'text', required: true }
    ],
    testimonials: [
        { name: 'name', label: 'Reviewer Name', type: 'text', required: true },
        { name: 'role', label: 'Role/Location', type: 'text', required: true },
        { name: 'text', label: 'Review Text', type: 'textarea', required: true },
        { name: 'rating', label: 'Rating (1-5)', type: 'number', required: true },
        { name: 'image', label: 'Profile Image URL', type: 'text', required: true }
    ]
};

const Dashboard = () => {
    const [data, setData] = useState({ services: [], gallery: [], testimonials: [] });
    const [loading, setLoading] = useState(true);
    const [modalState, setModalState] = useState({ isOpen: false, type: null, item: null });

    const fetchData = async () => {
        setLoading(true);
        try {
            const sections = ['services', 'gallery', 'testimonials'];
            const fetchedData = {};

            for (const section of sections) {
                const snapshot = await getDocs(collection(db, `site_content/${section}/items`));
                fetchedData[section] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            }
            setData(fetchedData);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const openModal = (type, item = null) => {
        setModalState({ isOpen: true, type, item });
    };

    const handleSave = async (formData) => {
        const { type, item } = modalState;
        const collectionRef = collection(db, `site_content/${type}/items`);

        if (item && item.id) {
            // Update existing
            const docRef = doc(db, `site_content/${type}/items`, item.id);
            const { id, ...dataToSave } = formData;
            await setDoc(docRef, dataToSave);
        } else {
            // Add new
            await addDoc(collectionRef, formData);
        }
        await fetchData(); // Refresh data
    };

    const handleDelete = async (type, id) => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            await deleteDoc(doc(db, `site_content/${type}/items`, id));
            await fetchData();
        }
    };

    const renderList = (type, items, titleKey) => (
        <div className={styles.itemList}>
            <div className={styles.listHeader}>
                <h3>Current Items</h3>
                <button className={styles.addBtn} onClick={() => openModal(type)}>
                    <Plus size={16} /> Add New
                </button>
            </div>
            {items.length === 0 ? <p className={styles.emptyText}>No items found. Add one above.</p> : (
                <ul className={styles.itemsBlock}>
                    {items.map(item => (
                        <li key={item.id} className={styles.itemRow}>
                            <span className={styles.itemTitle}>{item[titleKey]}</span>
                            <div className={styles.itemActions}>
                                <button onClick={() => openModal(type, item)} className={styles.editBtn}><Pencil size={14} /></button>
                                <button onClick={() => handleDelete(type, item.id)} className={styles.deleteBtn}><Trash2 size={14} /></button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

    if (loading) return <div className={styles.loading}>Loading real-time database...</div>;

    return (
        <div className={styles.dashboard}>
            <header className={styles.header}>
                <div>
                    <h1>CMS Dashboard</h1>
                    <p>Manage the dynamic content on your live website.</p>
                </div>
            </header>

            <div className={styles.grid}>
                {/* Services Card */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <div className={styles.cardIcon}><Navigation size={20} /></div>
                        <h2>Services</h2>
                    </div>
                    {renderList('services', data.services, 'title')}
                </div>

                {/* Gallery Card */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <div className={styles.cardIcon}><ImageIcon size={20} /></div>
                        <h2>Gallery</h2>
                    </div>
                    {renderList('gallery', data.gallery, 'alt')}
                </div>

                {/* Testimonials Card */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <div className={styles.cardIcon}><Pencil size={20} /></div>
                        <h2>Testimonials</h2>
                    </div>
                    {renderList('testimonials', data.testimonials, 'name')}
                </div>
            </div>

            <EditorModal
                isOpen={modalState.isOpen}
                onClose={() => setModalState({ isOpen: false, type: null, item: null })}
                onSave={handleSave}
                item={modalState.item}
                fields={modalState.type ? SCHEMA[modalState.type] : []}
                title={modalState.item ? `Edit ${modalState.type}` : `Add New ${modalState.type}`}
            />
        </div>
    );
};

export default Dashboard;
