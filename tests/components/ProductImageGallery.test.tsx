import { render, screen } from '@testing-library/react'
import ProductImageGallery from '../../src/components/ProductImageGallery'

describe('ProductImageGallery Component', () => {
    it('should render nothing if given an empty array', () => {
        const {container} = render(<ProductImageGallery imageUrls={[]} />)
        expect(container).toBeEmptyDOMElement()
    })

    it('should render list of images', () => {
        const imgUrls = ["url1","url2"]
        render(<ProductImageGallery imageUrls={imgUrls} />)
        const images = screen.getAllByRole("img")
        expect(images).toHaveLength(2)
        imgUrls.forEach((url,index)=>{
            expect(images[index]).toHaveAttribute("src",url)
        })
    })
})