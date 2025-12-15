import React, { useEffect, useState } from 'react'
import Modal from 'react-modal'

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

function UpdateModal({ isOpen, onClose, task, onUpdate }) {
  const [taskname, setTaskname] = useState('');
  const [taskdate, setTaskdate] = useState(''); 
  const [taskstatus, setTaskstatus] = useState('pending');

  useEffect(() => {
    if (task) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTaskname(task.name);
      setTaskdate(task.date);
      setTaskstatus(task.status);
    }
  }, [task]);

  function submit(e) {
    e.preventDefault();

    const updatedTask = {
      id: task.id, 
      name: taskname,
      date: taskdate,
      status: taskstatus
    };

    onUpdate(updatedTask);
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      style={customStyles}
      contentLabel="Update Task"
    >
      <div className='modal-content'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-2xl font-bold text-gray-800'>Update Task</h2>
          <button 
            onClick={onClose}
            className='text-gray-400 hover:text-gray-600 text-2xl'
            type="button"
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
              required/>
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

              <button 
                type='button'
                onClick={() => setTaskstatus('completed')}
                className={`flex items-center justify-center p-4 rounded-lg border-2 transition-all ${taskstatus === 'completed'
                  ? 'border-green-500 bg-green-50 text-green-700' 
                  : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
                <i className="fa-solid fa-circle-check"></i>
                <span className='text-black font-semibold ml-1'>
                  Completed
                </span>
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
            <button 
              type='button'
              onClick={onClose}
              className='px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium'>
              Cancel
            </button>
            <button 
              type='submit'
              className='px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium'>
              Update
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

export default UpdateModal;