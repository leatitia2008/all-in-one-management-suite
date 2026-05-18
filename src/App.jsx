import { useState } from 'react';

function App() {
  // ========== ACTIVE TAB STATE ==========
  const [activeTab, setActiveTab] = useState('students');

  // ========== 1. STUDENT MANAGEMENT STATE ==========
  const [students, setStudents] = useState([]);
  const [studentForm, setStudentForm] = useState({ name: '', age: '', class: '' });
  const [editingStudentId, setEditingStudentId] = useState(null);

  // ========== 2. PRODUCT INVENTORY STATE ==========
  const [products, setProducts] = useState([]);
  const [productForm, setProductForm] = useState({ name: '', price: '', quantity: '' });
  const [editingProductId, setEditingProductId] = useState(null);

  // ========== 3. TASK MANAGER STATE ==========
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);

  // ========== 4. TEACHER RECORDS STATE ==========
  const [teachers, setTeachers] = useState([]);
  const [teacherForm, setTeacherForm] = useState({ name: '', subject: '', phone: '' });
  const [editingTeacherId, setEditingTeacherId] = useState(null);
  const [teacherSearch, setTeacherSearch] = useState('');

  // ========== 5. CART MANAGER STATE ==========
  const [cartItems, setCartItems] = useState([]);
  const [cartForm, setCartForm] = useState({ name: '', price: '', quantity: '' });
  const [editingCartId, setEditingCartId] = useState(null);

  // ========== 6. BOOK LIBRARY STATE ==========
  const [books, setBooks] = useState([]);
  const [bookForm, setBookForm] = useState({ title: '', author: '', year: '' });
  const [editingBookId, setEditingBookId] = useState(null);
  const [bookFilter, setBookFilter] = useState({ author: '', year: '' });

  // ============================================
  // 1. STUDENT MANAGEMENT FUNCTIONS
  // ============================================
  const handleStudentChange = (e) => {
    setStudentForm({ ...studentForm, [e.target.name]: e.target.value });
  };

  const handleStudentSubmit = (e) => {
    e.preventDefault();
    if (!studentForm.name || !studentForm.age || !studentForm.class) {
      alert('Please fill all fields');
      return;
    }

    if (editingStudentId) {
      setStudents(students.map(s => s.id === editingStudentId ? { ...studentForm, id: editingStudentId } : s));
      setEditingStudentId(null);
    } else {
      setStudents([...students, { ...studentForm, id: Date.now() }]);
    }
    setStudentForm({ name: '', age: '', class: '' });
  };

  const handleEditStudent = (student) => {
    setStudentForm({ name: student.name, age: student.age, class: student.class });
    setEditingStudentId(student.id);
  };

  const handleDeleteStudent = (id) => {
    if (confirm('Delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  // ============================================
  // 2. PRODUCT INVENTORY FUNCTIONS
  // ============================================
  const handleProductChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price || !productForm.quantity) {
      alert('Please fill all fields');
      return;
    }

    const productData = {
      name: productForm.name,
      price: parseFloat(productForm.price),
      quantity: parseInt(productForm.quantity)
    };

    if (editingProductId) {
      setProducts(products.map(p => p.id === editingProductId ? { ...productData, id: editingProductId } : p));
      setEditingProductId(null);
    } else {
      setProducts([...products, { ...productData, id: Date.now() }]);
    }
    setProductForm({ name: '', price: '', quantity: '' });
  };

  const handleEditProduct = (product) => {
    setProductForm({ name: product.name, price: product.price, quantity: product.quantity });
    setEditingProductId(product.id);
  };

  const handleDeleteProduct = (id) => {
    if (confirm('Delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const getStockColor = (quantity) => {
    if (quantity === 0) return 'bg-red-600';
    if (quantity < 5) return 'bg-orange-500';
    if (quantity < 10) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStockStatus = (quantity) => {
    if (quantity === 0) return 'Out of Stock!';
    if (quantity < 5) return 'Very Low Stock!';
    if (quantity < 10) return 'Low Stock';
    return 'In Stock';
  };

  // ============================================
  // 3. TASK MANAGER FUNCTIONS
  // ============================================
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      alert('Please enter a task');
      return;
    }

    if (editingTaskId) {
      setTasks(tasks.map(t => t.id === editingTaskId ? { ...t, title: taskTitle } : t));
      setEditingTaskId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), title: taskTitle, completed: false }]);
    }
    setTaskTitle('');
  };

  const toggleTaskComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleEditTask = (task) => {
    setTaskTitle(task.title);
    setEditingTaskId(task.id);
  };

  const handleDeleteTask = (id) => {
    if (confirm('Delete this task?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  // ============================================
  // 4. TEACHER RECORDS FUNCTIONS
  // ============================================
  const handleTeacherChange = (e) => {
    setTeacherForm({ ...teacherForm, [e.target.name]: e.target.value });
  };

  const handleTeacherSubmit = (e) => {
    e.preventDefault();
    if (!teacherForm.name || !teacherForm.subject || !teacherForm.phone) {
      alert('Please fill all fields');
      return;
    }

    if (editingTeacherId) {
      setTeachers(teachers.map(t => t.id === editingTeacherId ? { ...teacherForm, id: editingTeacherId } : t));
      setEditingTeacherId(null);
    } else {
      setTeachers([...teachers, { ...teacherForm, id: Date.now() }]);
    }
    setTeacherForm({ name: '', subject: '', phone: '' });
  };

  const handleEditTeacher = (teacher) => {
    setTeacherForm({ name: teacher.name, subject: teacher.subject, phone: teacher.phone });
    setEditingTeacherId(teacher.id);
  };

  const handleDeleteTeacher = (id) => {
    if (confirm('Delete this teacher?')) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(teacherSearch.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(teacherSearch.toLowerCase()) ||
    teacher.phone.includes(teacherSearch)
  );

  // ============================================
  // 5. CART MANAGER FUNCTIONS
  // ============================================
  const handleCartChange = (e) => {
    setCartForm({ ...cartForm, [e.target.name]: e.target.value });
  };

  const handleCartSubmit = (e) => {
    e.preventDefault();
    if (!cartForm.name || !cartForm.price || !cartForm.quantity) {
      alert('Please fill all fields');
      return;
    }

    const price = parseFloat(cartForm.price);
    const quantity = parseInt(cartForm.quantity);

    if (editingCartId) {
      setCartItems(cartItems.map(item => item.id === editingCartId ? 
        { ...item, name: cartForm.name, price: price, quantity: quantity, total: price * quantity } : item));
      setEditingCartId(null);
    } else {
      setCartItems([...cartItems, { 
        id: Date.now(), 
        name: cartForm.name, 
        price: price, 
        quantity: quantity, 
        total: price * quantity 
      }]);
    }
    setCartForm({ name: '', price: '', quantity: '' });
  };

  const updateCartQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      if (confirm('Remove item?')) {
        setCartItems(cartItems.filter(item => item.id !== id));
      }
      return;
    }
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity, total: item.price * newQuantity } : item
    ));
  };

  const handleEditCart = (item) => {
    setCartForm({ name: item.name, price: item.price, quantity: item.quantity });
    setEditingCartId(item.id);
  };

  const handleDeleteCart = (id) => {
    if (confirm('Remove from cart?')) {
      setCartItems(cartItems.filter(item => item.id !== id));
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  // ============================================
  // 6. BOOK LIBRARY FUNCTIONS
  // ============================================
  const handleBookChange = (e) => {
    setBookForm({ ...bookForm, [e.target.name]: e.target.value });
  };

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (!bookForm.title || !bookForm.author || !bookForm.year) {
      alert('Please fill all fields');
      return;
    }

    if (editingBookId) {
      setBooks(books.map(b => b.id === editingBookId ? { ...bookForm, id: editingBookId } : b));
      setEditingBookId(null);
    } else {
      setBooks([...books, { ...bookForm, id: Date.now() }]);
    }
    setBookForm({ title: '', author: '', year: '' });
  };

  const handleEditBook = (book) => {
    setBookForm({ title: book.title, author: book.author, year: book.year });
    setEditingBookId(book.id);
  };

  const handleDeleteBook = (id) => {
    if (confirm('Delete this book?')) {
      setBooks(books.filter(b => b.id !== id));
    }
  };

  const filteredBooks = books.filter(book => {
    if (bookFilter.author && !book.author.toLowerCase().includes(bookFilter.author.toLowerCase())) return false;
    if (bookFilter.year && book.year !== bookFilter.year) return false;
    return true;
  });

  // ============================================
  // RENDER COMPONENTS
  // ============================================
  const tabs = [
    { id: 'students', name: '📚 Students', icon: '👨‍🎓' },
    { id: 'products', name: '📦 Products', icon: '🛍️' },
    { id: 'tasks', name: '✅ Tasks', icon: '📝' },
    { id: 'teachers', name: '👩‍🏫 Teachers', icon: '👨‍🏫' },
    { id: 'cart', name: '🛒 Cart', icon: '🛍️' },
    { id: 'books', name: '📖 Books', icon: '📚' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation Tabs */}
      <div className="bg-white shadow-lg sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto py-3 gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-lg font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* ============================================ */}
        {/* 1. STUDENT MANAGEMENT */}
        {/* ============================================ */}
        {activeTab === 'students' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📚 Student Management</h2>
            
            {/* Form */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">{editingStudentId ? '✏️ Edit Student' : '➕ Add Student'}</h3>
              <form onSubmit={handleStudentSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input type="text" name="name" placeholder="Full Name" value={studentForm.name} onChange={handleStudentChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="number" name="age" placeholder="Age" value={studentForm.age} onChange={handleStudentChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="text" name="class" placeholder="Class" value={studentForm.class} onChange={handleStudentChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  {editingStudentId ? 'Update' : 'Add'}
                </button>
              </form>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr><th className="p-3 text-left">#</th><th className="p-3 text-left">Name</th><th className="p-3 text-left">Age</th><th className="p-3 text-left">Class</th><th className="p-3 text-left">Actions</th></tr>
                </thead>
                <tbody>
                  {students.length === 0 ? (
                    <tr><td colSpan="5" className="text-center p-8 text-gray-500">No students added yet</td></tr>
                  ) : (
                    students.map((s, i) => (
                      <tr key={s.id} className="border-t hover:bg-gray-50">
                        <td className="p-3">{i+1}</td>
                        <td className="p-3 font-medium">{s.name}</td>
                        <td className="p-3">{s.age}</td>
                        <td className="p-3"><span className="px-2 py-1 bg-blue-100 rounded-full text-sm">{s.class}</span></td>
                        <td className="p-3 space-x-2">
                          <button onClick={() => handleEditStudent(s)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
                          <button onClick={() => handleDeleteStudent(s.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ============================================ */}
        {/* 2. PRODUCT INVENTORY */}
        {/* ============================================ */}
        {activeTab === 'products' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📦 Product Inventory</h2>
            
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">{editingProductId ? '✏️ Edit Product' : '➕ Add Product'}</h3>
              <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input type="text" name="name" placeholder="Product Name" value={productForm.name} onChange={handleProductChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="number" name="price" placeholder="Price" value={productForm.price} onChange={handleProductChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="number" name="quantity" placeholder="Quantity" value={productForm.quantity} onChange={handleProductChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  {editingProductId ? 'Update' : 'Add'}
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length === 0 ? (
                <div className="col-span-full text-center p-8 bg-white rounded-xl text-gray-500">No products added yet</div>
              ) : (
                products.map(p => (
                  <div key={p.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className={`${getStockColor(p.quantity)} p-4 text-white`}>
                      <h3 className="text-xl font-bold">{p.name}</h3>
                      <p className="text-sm opacity-90">ID: {p.id.toString().slice(-6)}</p>
                    </div>
                    <div className="p-4 space-y-2">
                      <p className="text-2xl font-bold text-green-600">${p.price.toFixed(2)}</p>
                      <p className={`font-semibold ${p.quantity < 5 ? 'text-orange-600' : 'text-gray-800'}`}>
                        Quantity: {p.quantity} units
                      </p>
                      <p className="text-gray-600">Total Value: ${(p.price * p.quantity).toFixed(2)}</p>
                      <div className={`p-2 rounded-lg text-center text-sm font-medium ${p.quantity < 5 ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}`}>
                        {getStockStatus(p.quantity)}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => handleEditProduct(p)} className="flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600">Edit</button>
                        <button onClick={() => handleDeleteProduct(p.id)} className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600">Delete</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ============================================ */}
        {/* 3. TASK MANAGER */}
        {/* ============================================ */}
        {activeTab === 'tasks' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">✅ Task Manager</h2>
            
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <form onSubmit={handleAddTask} className="flex gap-3">
                <input type="text" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Enter a task..."
                  className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                  {editingTaskId ? 'Update' : 'Add Task'}
                </button>
              </form>
            </div>

            <div className="space-y-3">
              {tasks.length === 0 ? (
                <div className="text-center p-8 bg-white rounded-xl text-gray-500">No tasks yet</div>
              ) : (
                tasks.map(t => (
                  <div key={t.id} className={`bg-white rounded-xl shadow-md p-4 flex items-center justify-between ${t.completed ? 'bg-gray-50' : ''}`}>
                    <div className="flex items-center gap-3 flex-1">
                      <input type="checkbox" checked={t.completed} onChange={() => toggleTaskComplete(t.id)} className="w-5 h-5" />
                      <span className={`text-lg ${t.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>{t.title}</span>
                    </div>
                    <div className="space-x-2">
                      <button onClick={() => handleEditTask(t)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
                      <button onClick={() => handleDeleteTask(t.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ============================================ */}
        {/* 4. TEACHER RECORDS */}
        {/* ============================================ */}
        {activeTab === 'teachers' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">👩‍🏫 Teacher Records</h2>
            
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">{editingTeacherId ? '✏️ Edit Teacher' : '➕ Add Teacher'}</h3>
              <form onSubmit={handleTeacherSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input type="text" name="name" placeholder="Full Name" value={teacherForm.name} onChange={handleTeacherChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="text" name="subject" placeholder="Subject" value={teacherForm.subject} onChange={handleTeacherChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="tel" name="phone" placeholder="Phone" value={teacherForm.phone} onChange={handleTeacherChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  {editingTeacherId ? 'Update' : 'Add'}
                </button>
              </form>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <input type="text" placeholder="🔍 Search by name, subject, or phone..." value={teacherSearch} onChange={(e) => setTeacherSearch(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr><th className="p-3 text-left">#</th><th className="p-3 text-left">Name</th><th className="p-3 text-left">Subject</th><th className="p-3 text-left">Phone</th><th className="p-3 text-left">Actions</th></tr>
                </thead>
                <tbody>
                  {filteredTeachers.length === 0 ? (
                    <tr><td colSpan="5" className="text-center p-8 text-gray-500">No teachers found</td></tr>
                  ) : (
                    filteredTeachers.map((t, i) => (
                      <tr key={t.id} className="border-t hover:bg-gray-50">
                        <td className="p-3">{i+1}</td><td className="p-3 font-medium">{t.name}</td>
                        <td className="p-3"><span className="px-2 py-1 bg-purple-100 rounded-full text-sm">{t.subject}</span></td>
                        <td className="p-3">{t.phone}</td>
                        <td className="p-3 space-x-2">
                          <button onClick={() => handleEditTeacher(t)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
                          <button onClick={() => handleDeleteTeacher(t.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ============================================ */}
        {/* 5. CART MANAGER */}
        {/* ============================================ */}
        {activeTab === 'cart' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">🛒 Shopping Cart</h2>
            
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">{editingCartId ? '✏️ Edit Item' : '➕ Add Item'}</h3>
              <form onSubmit={handleCartSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input type="text" name="name" placeholder="Item Name" value={cartForm.name} onChange={handleCartChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="number" name="price" placeholder="Price" value={cartForm.price} onChange={handleCartChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="number" name="quantity" placeholder="Quantity" value={cartForm.quantity} onChange={handleCartChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  {editingCartId ? 'Update' : 'Add to Cart'}
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-3">
                {cartItems.length === 0 ? (
                  <div className="text-center p-8 bg-white rounded-xl text-gray-500">Cart is empty</div>
                ) : (
                  cartItems.map(item => (
                    <div key={item.id} className="bg-white rounded-xl shadow-md p-4 flex items-center justify-between">
                      <div className="flex-1"><h3 className="font-bold">{item.name}</h3><p className="text-gray-600">${item.price.toFixed(2)} each</p></div>
                      <div className="flex items-center gap-3"><button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="w-8 h-8 bg-gray-200 rounded-full">-</button>
                        <span className="font-bold w-12 text-center">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="w-8 h-8 bg-gray-200 rounded-full">+</button></div>
                      <div className="text-right min-w-[100px]"><div className="font-bold text-orange-600">${item.total.toFixed(2)}</div>
                        <button onClick={() => handleEditCart(item)} className="text-yellow-600 text-sm mr-2">Edit</button>
                        <button onClick={() => handleDeleteCart(item.id)} className="text-red-600 text-sm">Remove</button></div>
                    </div>
                  ))
                )}
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 h-fit">
                <h3 className="text-xl font-bold mb-4">💰 Cart Summary</h3>
                <div className="space-y-2"><div className="flex justify-between"><span>Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Tax (8%):</span><span>${tax.toFixed(2)}</span></div>
                  <div className="border-t pt-2 mt-2"><div className="flex justify-between text-xl font-bold"><span>Total:</span><span className="text-orange-600">${total.toFixed(2)}</span></div></div>
                  <button className="w-full mt-4 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 font-semibold">Checkout</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================ */}
        {/* 6. BOOK LIBRARY */}
        {/* ============================================ */}
        {activeTab === 'books' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📖 Book Library</h2>
            
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">{editingBookId ? '✏️ Edit Book' : '➕ Add Book'}</h3>
              <form onSubmit={handleBookSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input type="text" name="title" placeholder="Book Title" value={bookForm.title} onChange={handleBookChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="text" name="author" placeholder="Author" value={bookForm.author} onChange={handleBookChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="text" name="year" placeholder="Year" value={bookForm.year} onChange={handleBookChange}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  {editingBookId ? 'Update' : 'Add'}
                </button>
              </form>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="🔍 Filter by Author..." value={bookFilter.author} onChange={(e) => setBookFilter({...bookFilter, author: e.target.value})}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <input type="text" placeholder="🔍 Filter by Year..." value={bookFilter.year} onChange={(e) => setBookFilter({...bookFilter, year: e.target.value})}
                  className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.length === 0 ? (
                <div className="col-span-full text-center p-8 bg-white rounded-xl text-gray-500">No books found</div>
              ) : (
                filteredBooks.map(b => (
                  <div key={b.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4"><span className="text-4xl">📘</span></div>
                    <div className="p-4"><h3 className="text-xl font-bold mb-2">{b.title}</h3><p className="text-gray-600">✍️ {b.author}</p>
                      <p className="text-gray-500 text-sm mt-1">📅 {b.year}</p>
                      <div className="flex gap-2 mt-4"><button onClick={() => handleEditBook(b)} className="flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600">Edit</button>
                        <button onClick={() => handleDeleteBook(b.id)} className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600">Delete</button></div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;