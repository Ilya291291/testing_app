import { render, screen } from "@testing-library/react";
import { Notifier } from "src/components/Notifier";

describe('Оповещение при вополнении задачи', () => {
    it('появляется и содержит заголовок задачи', () => {
        const fn = jest.fn();
        render(
            <Notifier open={true} task="Любая задача" onClose={fn} />
        );
        const notification = screen.getByText('Любая задача');
        expect(notification).toBeInTheDocument();
    });
    it('одновременно может отображаться только одно', async () => {
        const mockOnClose = jest.fn();

        const { container, rerender } = render(
          <Notifier 
            task="First Task" 
            open={true} 
            onClose={mockOnClose} 
          />
        );
    
        rerender(
          <Notifier 
            task="Second Task" 
            open={true} 
            onClose={mockOnClose} 
          />
        );
    
        const visibleNotifiers = container.querySelectorAll('.notifier-wrapper');
    
        expect(visibleNotifiers.length).toBe(1)
    })
})