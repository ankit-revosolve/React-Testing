import { render, screen } from '@testing-library/react'
import ExpandableText from '../../src/components/ExpandableText'
import userEvent from '@testing-library/user-event'

describe('ExpandableText Component', () => {
    
    it('should render full text if length is less than 255 characters', () => {
        const text = "some small line of text"
        render(<ExpandableText text={text} />)
        const txt = screen.getByText(text)
        expect(txt).toBeInTheDocument()
    })

    it('should render \'...\' and show more button if text length is greater than 255 characters', () => {
        const text = "a".repeat(256)
        
        render(<ExpandableText text={text} />)
        
        const truncatedText = text.slice(0,255) + "..."
        expect(screen.getByText(truncatedText)).toBeInTheDocument()

        const button = screen.getByRole('button')
        expect(button).toHaveTextContent(/more/i)
    })

    it('should expand the text and button should show \'Show Less\' ',async () => {
        const longText = "a".repeat(256)

        render(<ExpandableText text={longText} />)

        const button = screen.getByRole('button')
        const user = userEvent.setup()
        await user.click(button)

        expect(screen.getByText(longText)).toBeInTheDocument()
        expect(button).toHaveTextContent(/less/i)
    })

    it('should collapse the text and button should show \'Show More\' ', async () => {
        const longText = "a".repeat(256)
        const truncatedText = longText.slice(0,255) + "..."

        render(<ExpandableText text={longText} />)
        const button = screen.getByRole('button')
        const user = userEvent.setup()
        await user.click(button)

        await user.click(button)

        expect(screen.getByText(truncatedText)).toBeInTheDocument()
        expect(button).toHaveTextContent(/more/i)
    })
})