import React from 'react'

function Table({ tasks, onDelete, onEdit}) {
  return (
    <div className="justify-center items-center min-h-screen">
      <div className="w-full max-w-5xl">
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="w-full divide-y divide-gray-200">
            <thead className="bg-sky-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-black uppercase tracking-wider">
                  No
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Task name
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            
            <tbody className="bg-white divide-y divide-gray-200">
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <p className="text-gray-500 font-medium">No tasks available yet</p>
                      <p className="text-gray-400 text-sm mt-1">Please add some tasks using the "Add Task" button</p>
                    </div>
                  </td>
                </tr>
              ) : (
                tasks.map((task, index) => (
                  <tr key={task.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {task.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {task.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-block px-3 py-1 text-xs rounded-sm leading-5 font-semibold text-white ${
                        task.status === 'pending' ? 'bg-red-600' : 'bg-green-600'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button 
                        onClick={() => onEdit(task)}
                        className="bg-blue-600 px-3 py-2 rounded-sm text-white hover:bg-blue-700 mr-2"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => onDelete(task.id)}
                        className="bg-red-600 px-3 py-2 rounded-sm text-white hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Table 