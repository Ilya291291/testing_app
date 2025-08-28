import { Item } from "src/components/Item";
import { render, screen } from '@testing-library/react';
import ue from '@testing-library/user-event';

describe('Элемент списка задач', () => {
    it('название не должно быть больше 32 символов', () => {
        const onToggle = jest.fn();
        const onDelete = jest.fn();
        render(
            <Item 
                header="Название, в котором больше 32 символов" 
                done={false} 
                id='1' 
                onToggle={onToggle} 
                onDelete={onDelete}
            />
        )
        const liElement = screen.queryByRole('listitem');
        expect(liElement).not.toBeInTheDocument()
    });
    it('название не должно быть пустым', () => {
        const onToggle = jest.fn();
        const onDelete = jest.fn();
        render(
            <Item 
                header="" 
                done={false} 
                id='1' 
                onToggle={onToggle} 
                onDelete={onDelete}
            />
        )
        const liElement = screen.queryByRole('listitem');
        expect(liElement).not.toBeInTheDocument()
    });
    it('нельзя удалять невыполненные задачи', () => {
        const onToggle = jest.fn();
        const onDelete = jest.fn();
        render(
            <Item 
                header="Погулять с собакеном" 
                done={false} 
                id='1' 
                onToggle={onToggle} 
                onDelete={onDelete}
            />
        )

        const deleteBtn = screen.queryByRole('button')
        expect(deleteBtn).toBeDisabled()
    });
    it('можно удалять выполненные задачи', () => {
        const onToggle = jest.fn();
        const onDelete = jest.fn();
        render(
            <Item 
                header="Погулять с собакеном" 
                done={true} 
                id='1' 
                onToggle={onToggle} 
                onDelete={onDelete}
            />
        )

        const deleteBtn = screen.queryByRole('button')
        expect(deleteBtn).not.toBeDisabled()
    });
    it('можно удалять выполненные задачи', async () => {
        const userEvent = ue.setup({
            advanceTimers: jest.advanceTimersByTime
        });
        const onToggle = jest.fn();
        const onDelete = jest.fn();
        render(
            <Item 
                header="Погулять с собакеном" 
                done={false}
                id='1' 
                onToggle={onToggle} 
                onDelete={onDelete}
            />
        )

        const label = screen.getByLabelText('Погулять с собакеном');
        await userEvent.click(label);
        const inputElem = screen.getByRole('checkbox') as HTMLInputElement
        expect(inputElem.checked).toBe(true);
        expect(onToggle).toHaveBeenCalledWith('1')
    });
});