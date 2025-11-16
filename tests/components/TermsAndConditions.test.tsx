import { render, screen } from '@testing-library/react'
import TermsAndConditions from '../../src/components/TermsAndConditions'
import userEvent from '@testing-library/user-event'

describe('TermsAndConditions Component', () => {
    it('should render a heading and un-checked checkbox with disabled button', () => {
        render(<TermsAndConditions/>)

        const heading = screen.getByRole("heading")
        expect(heading).toBeInTheDocument()
        expect(heading).toHaveTextContent('Terms & Conditions')

        const chkbx = screen.getByRole("checkbox")
        expect(chkbx).toBeInTheDocument()
        expect(chkbx).not.toBeChecked()

        const button = screen.getByRole("button")
        expect(button).toBeInTheDocument()
        expect(button).toBeDisabled()
    })
    
    it('should enable the button when checkbox is active',async () => {
        render(<TermsAndConditions/>)

        const chkbx = screen.getByRole("checkbox")
        const user = userEvent.setup()
        await user.click(chkbx)

        const button = screen.getByRole("button")
        expect(button).toBeEnabled()
    })
})