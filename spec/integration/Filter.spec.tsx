import { render, screen, waitFor } from '@testing-library/react'
import { TaskList } from 'src/modules/TaskList';
import ue from "@testing-library/user-event";
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import taskListReducer from "src/store/taskSlice"

describe('Список задач', () => {
    // не содержит выполненные задачи
    // после нажатия на кнопку фильтрации
    it.skip('с включенным фильтром', async () => {
        const userEvent = ue.setup({
            advanceTimers: jest.advanceTimersByTime
        });
        const initialTasks = [
            {
                id: "1",
                header: "купить хлеб",
                done: false,
            },
            {
                id: "2", 
                header: "купить молоко", 
                done: false,
            },
            {
                id: "3",
                header: "выгулять собаку", 
                done: true,
            }
        ]

        const store = configureStore({
            reducer: {
                taskList: taskListReducer
            },
            preloadedState: {
                taskList: {
                    list: initialTasks,
                    notification: '',    
                }
            }
        })

        render(
            <Provider store={store}>
                <TaskList />
            </Provider>
        )
        const initialVisibleItems = screen.getAllByRole('listitem')
        expect(initialVisibleItems).toHaveLength(3)

        const filterButton = screen.getByText('Фильтр')
        
        await userEvent.click(filterButton)

        await waitFor(() => {
            const filteredItems = screen.getAllByRole('listitem')
            expect(filteredItems).toHaveLength(2)
        })
        screen.debug()
    });
    
    // показывает как выполненные, так и не выполненные задачи
    // после повторного нажатия на кнопку фильтрации
    it.skip('с выключенным фильтром', async () => {
        const userEvent = ue.setup({
            advanceTimers: jest.advanceTimersByTime
        });
        const initialTasks = [
            {
                id: "1",
                header: "купить хлеб",
                done: false,
            },
            {
                id: "2", 
                header: "купить молоко", 
                done: false,
            },
            {
                id: "3",
                header: "выгулять собаку", 
                done: true,
            }
        ]

        const store = configureStore({
            reducer: {
                taskList: taskListReducer
            },
            preloadedState: {
                taskList: {
                    list: initialTasks,
                    notification: '',    
                }
            }
        })

        render(
            <Provider store={store}>
                <TaskList />
            </Provider>
        )
        const initialVisibleItems = screen.getAllByRole('listitem')
        expect(initialVisibleItems).toHaveLength(3)

        const filterButton = screen.getByText('Фильтр')
        
        await userEvent.click(filterButton)

        await waitFor(() => {
            const filteredItems = screen.getAllByRole('listitem')
            expect(filteredItems).toHaveLength(2)
            console.log('length - 2', filteredItems.length)
        })
        
        await userEvent.click(filterButton)
        await waitFor(() => {
            const filteredItems = screen.getAllByRole('listitem')
            expect(filteredItems).toHaveLength(3)
            console.log('length - 3', filteredItems.length)
        })

    }),
    it('Появление фильтра только, если задачи есть', async () => {
        const initialTasks: Task[] = []

        const store = configureStore({
            reducer: {
                taskList: taskListReducer
            },
            preloadedState: {
                taskList: {
                    list: initialTasks,
                    notification: '',    
                }
            }
        })

        render(
            <Provider store={store}>
                <TaskList />
            </Provider>
        )
        expect(screen.queryByText('Фильтр')).not.toBeInTheDocument()
    });
});
