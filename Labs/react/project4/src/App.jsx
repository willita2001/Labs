import { useState } from 'react';
import './App.css';
import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  const pendingTasks = useMemo(() => {
    return tasks.filter((task) => !task.isCompleted)
  }, [tasks])

  const onAdd = () => {
    const taskExists = tasks.find((element) => element.value === task)
    if (taskExists) {
      alert("Task already exists")
    } else {
      const obj = { value: task, isCompleted: false }
      const oldTasks = [...tasks]
      oldTasks.push(obj)
      setTasks(oldTasks)
      setTask("")
    }
  }

  const onClear = () => {
    setTasks([])
  }

  const onDelete = (id) => {
    const newTasks = tasks.filter((element, index) => index !== id)
    setTasks(newTasks)
  }

  const onTaskComplete = (element) => {
    const targetTask = tasks.find((task) => task.value === element.value)
    targetTask.isCompleted = !targetTask.isCompleted
    const newTasks = tasks.map((task) => task.value === element.value ? targetTask : task)
    setTasks(newTasks)
  }

  return (
    <>
      <div style={{ border: "1px solid black", height: "100vh", background: "linear-gradient(180deg, #69e7cf, #4a7ee4)", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div style={{ background: "#fff", width: "300px", boxShadow: "0px 0px 18px 0px #00000024", borderRadius: "7px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", padding: "20px" }}>
          <div style={{ fontSize: "20px", fontFamily: "sans-serif", paddingBottom: "10px" }}>TODO App</div>
          <div style={{ display: "flex", gap: "5px", width: "100%" }}>
            <input style={{ height: "20px", border: "1px solid lightgrey", borderRadius: "3px", padding: "5px", outline: "none", color: "rgb(125 125 125)", width: "100%" }} placeholder='Add your task here...' value={task} onChange={(e) => setTask(e.target.value)} />
            <button disabled={task == ""} style={{ borderRadius: "5px", outline: "none", border: "1px solid transparent", background: task == "" ? "#ccc" : "#8d4ce8", color: "#eee", width: "40px", fontSize: "1rem" }} onClick={onAdd}>+</button>
          </div>
          <motion.div style={{ maxHeight: "300px", overflowY: "auto", width: "100%", margin: "10px 0", display: "flex", flexDirection: "column", gap: "10px" }}>
            <AnimatePresence>
              {
                tasks.map((element, index) => {
                  return <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={`${index}${element.value}`} style={{ display: "flex", height: "30px", background: "#f3f1f4", alignItems: "center", padding: "5px", borderRadius: "5px", overflowX: "hidden" }}>
                    <div style={{ width: "100%", color: "#333" }}>{element.value} {element.isCompleted ? "(completed)" : ""}</div>
                    <div style={{ display: "flex", gap: "5px" }}>
                      <button style={{ background: element.isCompleted ? "#333" : "#60df94", color: "#eee", border: "none", borderRadius: "5px" }} onClick={() => onTaskComplete(element)}>{element.isCompleted ? "✗" : "✔"}</button>
                      <button style={{ background: "#e54e3d", color: "#eee", border: "none", borderRadius: "5px" }} onClick={() => onDelete(index)}>🗑</button>
                    </div>
                  </motion.div>
                })
              }
            </AnimatePresence>
          </motion.div>
          <div style={{ display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center" }}>
            <div>You have {pendingTasks.length > 0 ? pendingTasks.length : "no"} pending {pendingTasks.length > 1 ? "tasks" : "task"}</div>
            {
              tasks.length > 0 &&
              <button onClick={onClear} style={{ borderRadius: "5px", outline: "none", border: "1px solid transparent", background: "#8d4ce8", color: "#eee", fontSize: "1rem", height: "30px" }}>Clear All</button>
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default App
