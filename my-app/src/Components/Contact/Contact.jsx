import React from 'react'
import "./Contact.css"
import mail from "../../assets/mail_icon.svg"
import call from "../../assets/call_icon.svg"
import github from "../../assets/github.png"
import linkedin from "../../assets/linkedin.png"


function Contact() {
    return (
        <div id='contact' className='contact'>

            <hr />
            <h1>Contact Me</h1>

            <div className="footer">

                <h4>Let's build something amazing together ! 🚀</h4>

                <div className="contact">
                    <img src={mail} alt='gtr' />
                    <p>venkatabharath88@gmail.com</p>

                    <img src={call} alt='gtr' />
                    <p>+91 8639196421</p>
                </div>

                <div className="social-media">
                   <a href="https://github.com/gtrbhai-ff"><img className='git' src={"data:image/png;base64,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"} alt='gtr' /></a>
                    <a href='https://www.linkedin.com/in/venkata-bharath-gundluru-7a531334b/'><img src={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKUAAACUCAMAAADF0xngAAAAY1BMVEX///8AAADFxcW+vr65ubny8vJHR0cPDw9YWFhKSkpgYGDZ2dmSkpL7+/sTExPMzMyrq6slJSXS0tLk5OTs7Oyzs7Nzc3OJiYl7e3suLi5nZ2cbGxuZmZlTU1NAQEChoaE3NzetxcybAAAE5klEQVR4nO2cbXuqMAyGqYoiiCiCKMr0///KM9zmIG2wL4ms1+H5qAzvFdo+SdMGwaRJkyZNmjSJX2nYKh0bA1ORl9eqOh3rOq7r46mqrmVejA3VURom1/i83wqo7f4cX5O/0LBFtoslvL7iXTZuoyZVIzehrG1TJWMhHsq9BuGP9uVhBMZ8czFgbHXZZG9mPEQm7fhsz+id7ZnXFohfqvM3MRablTWkEKvNWzp8afo+Ql1KdsbE/mH/qmYel8ozAaQQZ87mLI4kjK2ObG9n8kEGKcQH01Of0TztH51nHJA3UsZWN3LGlB7yE5PY1KUVA6QQFSkmE6QQJ0LMdMMEKcSGDpMP8hOTCnLHCCnEjgZyxgopBMm4mbn4NB2tKCz8XXHf5VInKNPV3R3yJCEe8yIMi4RwcDq5Qko9p3m6BEKH5NiDChiEReHvl6nUzrbau/m4Bt6u921KYdwfalwgpecNRo3cJt5VyuGZH6DtbUJwBdmr+WEfqUvdWHKEJRWlqGwhD9KtpKAqIaMUto0p9Y3VHF5S0FHWdpCKqXEBr5Gb21qWE6ViNJR6IqUTsXLEuWKqPsIbUXr4rU2iSwkAgmhpqHKSTTdX3ijqX0Ns4s0fORLZ9v7fBS2kRYC+Ru7UCU7JI421KSQ+Qzffc3kCnYi79qb9Z/CNq6uqZokzDAPK8NVSE49i6GaGRTg/G8ksXcgbguMys5nRSJTRa7SORoIUwgSS0OqIyzKO40h3KjVxmehreV/39Pztj+6nze9Ye78lh6KtPigOmZYzMXkx0XAGRGeZ+vNvniVcJsteh0lHA0p0tAQ2+Gkv+yb+y5neFEH24tWTj/Uhi6U7ZaQe+l5llZf6+YMcXTPRpsRTP8Nr/2f9qXyGZtR0KYcm5MEoZKufzcSjbD3K47BrGAzi9Vco8flRj1IKNYGGurr+UISvQOlRvtJQeknfr+PmkoZyKPTUtpgDowUR5cAMrL2cNpA9JaIc8FzauYM3UGboL4xAmczLuXIOKtASlTdTpkm8bUO41Woj2zH8J/QpKXpPdwVjKw+C6GCnvxhNMRL1F7MkTHT+0Q92CUZ16P3g9DzHfkF/VHedIT8hYFKhTl9c8CP9GdLVbQShvBAEfCNKqe82XJ2bam4BbYRRGjg3VxesehgghYpRGrhg14hClZIHAQ1GaRBRuEZnqr8HWQuM0iA6w22qJqXCTGhSmkS66FDETmmSNUD9nz2l5ntptM43GqUJJOpSuSnNMoPYi8lNaZZlxTLW3JRmGWss+89MaZj9xywmM6VpaR4S2PNSGq9KISt8vJTGK3yIX+eltChnHoHSothAGUiyUtqs4qsqIlgprSoiVFaWldKu3lpVxMpIaVvSqqgIZKS0rHpSuUx7SgAhU1qX48ndnI/SuhpPUS7ERulQ2SjbTDZKp8pgWOfCRWk+g3cFq5eZKB2rl+EzZ6J03kvRn4EWYU/PLGTZ+zhVjZdp75JFl9K5qh4kdc/rZUfr53f3/ueK3P4F+UtBskPBk90efuyc8WQXkic7ujzZHUe4+wSIcqehJ7s2PdkBG/ixmzjwZGe2J7vcPTkxIPDj9IXAk5MsAj9OBQk8OWEl8OO0mlY+nPzTKvPgFKVWPpxI9ZAHp3s95MNJaQ95cOrcU3/9BL+evlMXY2NMmjRp0qRJ/4X+AWvFVp1JmbykAAAAAElFTkSuQmCC"} alt='gtr' /></a>
                </div>

                <p className='copyright'>© 2025 Venkata Bharath. All rights reserved.</p>
                <p className='love'>Made with ❤️ by Bharath G.</p>

            </div>

        </div>
    )
}

export default Contact
