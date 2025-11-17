import { useState, useEffect } from 'react';
import { TaskStore } from '@/lib/taskStore';
import { Task, CreateTaskData, CreateSubTaskData } from '@/types/task';

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [taskStore] = useState(() => TaskStore.getInstance());

    useEffect(() => {
        const unsubscribe = taskStore.subscribe(setTasks);
        setTasks(taskStore.getTasks());
        return unsubscribe;
    }, [taskStore]);

    return {
        tasks,
        createTask: (data: CreateTaskData) => taskStore.createTask(data),
        updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt' | 'subTasks'>>) =>
            taskStore.updateTask(id, updates),
        deleteTask: (id: string) => taskStore.deleteTask(id),
        createSubTask: (taskId: string, data: CreateSubTaskData) =>
            taskStore.createSubTask(taskId, data),
        updateSubTask: (taskId: string, subTaskId: string, updates: Partial<Omit<Task['subTasks'][0], 'id' | 'createdAt'>>) =>
            taskStore.updateSubTask(taskId, subTaskId, updates),
        deleteSubTask: (taskId: string, subTaskId: string) =>
            taskStore.deleteSubTask(taskId, subTaskId),
        toggleTaskCompletion: (id: string) => taskStore.toggleTaskCompletion(id),
        toggleSubTaskCompletion: (taskId: string, subTaskId: string) =>
            taskStore.toggleSubTaskCompletion(taskId, subTaskId),
    };
}