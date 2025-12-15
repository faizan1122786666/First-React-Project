import React, { useEffect, useState } from 'react'
import Modal from 'react-modal'
import Table from './MyComponents/Table'
import UpdateModal from './MyComponents/UpdateModal'

const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    width: '500px',
    maxWidth: '90vw',
    padding: '2rem',
    borderRadius: '0.5rem',
    border: 'none',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  }
};

Modal.setAppElement('#root');

function App() {
  const [tasks, setTasks] = useState([]);
  const [modalIsOpen, setIsOpen] = useState(false);
  const [editModalIsOpen, setEditModalIsOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskname, setTaskname] = useState('');
  const [taskdate, setTaskdate] = useState(''); 
  const [taskstatus, setTaskstatus] = useState('pending');

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if(savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTasks(parsedTasks);
      } catch (error) {
        console.error('There is an error in the localStorage:', error);
        setTasks([]);
      }
    }
  }, []);

  useEffect(() => {
    if(tasks.length > 0)
    {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

   function openModal() {
    setIsOpen(true);
   }

  function closeModal() {
    setIsOpen(false);
    setTaskdate('');
    setTaskname('');
    setTaskstatus('pending');
  }

  function submit(e) {
    e.preventDefault();
    
    const newTask = {
      id: Date.now(),
      name: taskname,
      date: taskdate,
      status: taskstatus
    };

    setTasks([...tasks, newTask]);
    closeModal();
  }

    //   Delete Task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

    // Edit Task
  const editTask = (edit) => {
    setEditingTask(edit);
    setEditModalIsOpen(true);
  };

    // Update Task
  const updateTask = (update) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === update.id) {
        return update;
      }
      return task;
    });
    
    setTasks(updatedTasks);
    setEditModalIsOpen(false);
    setEditingTask(null);
  };

    // Close Edit Modal
  const closeEditModal = () => {
    setEditModalIsOpen(false);
    setEditingTask(null);
  };

  return (
    <div className='min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-8'>
      <header className='w-full p-8 h-24 text-center'>
        <h1 className='text-4xl font-bold text-gray-800'>TodoList</h1>
      </header>
      <p className='text-lg text-gray-600 text-center max-w-2xl mx-auto'>
        Add a list of tasks you need to complete or things you want to do.
      </p>
      
      <div className='ml-4 py-3 px-6 mt-8'>
        <button 
          onClick={openModal}
          className='bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2'
        >
          <i className="fa-solid fa-plus"></i>
          Add Task
        </button>
      </div>

      {/* Add Task Modal */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Add New Task"
      >
        <div className='modal-content'>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-2xl font-bold text-gray-800'>Add New Task</h2>
            <button 
              onClick={closeModal}
              className='text-gray-400 hover:text-gray-600 text-2xl'
            >
              <i className="fa-solid fa-times"></i>
            </button>
          </div>

          <form onSubmit={submit}>
            <div className='mb-6'>
              <label className='block font-semibold text-black mb-2'>
                Task Name
              </label>
              <input 
                type="text"
                value={taskname}
                onChange={(e) => setTaskname(e.target.value)}
                placeholder='Enter task name'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                required
              />
            </div>

            <div className='mb-6'>
              <label className='block font-semibold text-black mb-2'>
                Date
              </label>
              <input 
                type="date"
                value={taskdate}
                onChange={(e) => setTaskdate(e.target.value)}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                required
              />
            </div>

            <div className='mb-4'>
              <label className='block font-semibold text-black mb-2'>
                Status
              </label>
              <div className='mt-3 grid grid-cols-2 gap-2'>
                <button
                  type="button"
                  onClick={() => setTaskstatus('pending')}
                  className={`flex items-center justify-center p-4 rounded-lg border-2 transition-all ${taskstatus === 'pending' 
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700' 
                    : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
                  <i className="fa-solid fa-clock mr-1"></i>
                  <span className='text-black font-semibold'>Pending</span>
                </button>

                <button type='button'
                  onClick={() => setTaskstatus('completed')}
                  className={`flex items-center justify-center p-4 rounded-lg border-2 transition-all ${taskstatus === 'completed'
                    ? 'border-green-500 bg-green-50 text-green-700' 
                    : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
                  <i className="fa-solid fa-circle-check"></i>
                  <span className='text-black font-semibold ml-1'>
                    Completed</span>
                </button>
              </div>
            </div>
            
            <div className='mb-4'>
              <span className='text-sm'>Selected Status</span>
              <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold ${taskstatus === 'pending'
                ? 'text-yellow-800 bg-yellow-100' : 'text-green-800 bg-green-100'
                }`}>
                {taskstatus}
              </span>
            </div>

            <div className='grid grid-cols-2 gap-2'>
              <button type='button'
                onClick={closeModal}
                className='px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium'>
                Cancel
              </button>

              <button type='submit'
                className='px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium'>
                Save
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Update Modal */}
      <UpdateModal
        isOpen={editModalIsOpen}
        onClose={closeEditModal}
        task={editingTask}
        onUpdate={updateTask}
      />

      {/* Table  */}
      <div className='mt-10 max-w-6xl mx-auto px-4'>
        <Table 
          tasks={tasks} 
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </div>
    </div>
  )
}

export default App