import { render, screen } from '@testing-library/react'
import UserList from '../../src/components/UserList'
import { User } from '../../src/entities'

describe('UserList Component', () => {

    it('should render no users when users array is empty', () => {
        const users:User[] = []
        render(<UserList users={users} />)
        expect(screen.getByText(/no users/i)).toBeInTheDocument()
    })

    it('should render user list if user array is not empty', () => {
        const users:User[] = [{id:1,name:"Ankit"},{id:2,name:"Bhanushali"}]
        render(<UserList users={users} />)
        users.forEach((user)=>{
            const link = screen.getByRole("link",{name:user.name})
            expect(link).toBeInTheDocument()
            expect(link).toHaveAttribute('href',`/users/${user.id}`)
        })
    })
})