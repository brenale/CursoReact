import React from 'react'
import HeaderList from './headerList'
import HeaderListItem from './headerListItem'
import Logo from '../../Logo'
import HeaderLinks from './headerLinks'
import HeaderFormFilters from './headerFormFilters'
import HeaderActions from './HeaderActions'

const Header = () => {
    return (
        <header>
            <HeaderList>
                <HeaderListItem>
                    <Logo src='./public/logo.png' />
                </HeaderListItem>
                <HeaderListItem>
                    <HeaderLinks />
                        </HeaderListItem>
                        <HeaderListItem>
                            <HeaderFormFilters />
                        </HeaderListItem>
                        <HeaderListItem>
                            <HeaderActions />
                        </HeaderListItem>
                    </HeaderList>
                </header>
    )
}

export default Header;
