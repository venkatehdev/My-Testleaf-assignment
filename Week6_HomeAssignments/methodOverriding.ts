class browser {

    browserName: string 
    browserVersion: any

    constructor(browserName: string, browserVersion: any) {
        this.browserName = browserName
        this.browserVersion = browserVersion
    }

    openURL() {
        console.log(`Opening the URL in ${this.browserName} browser with version ${this.browserVersion}`)
    }
    closeBrowser() {
        console.log(`Closing the ${this.browserName} browser`)
    }
    navigateBack() {
        console.log(`Navigating back in the ${this.browserName} browser`)
    }

}

class chrome extends browser {
    openIncognito() {
        console.log(`Opening the incognito mode in ${this.browserName} browser`)
    }

    clearCache() {
        console.log(`Clearing the cache in ${this.browserName} browser`)
    }

    openURL() {
        console.log(`Opening the URL in ${this.browserName} browser with version ${this.browserVersion} in a new tab`)
    }

}

class edge extends browser {

    takeSnap() {
        console.log(`Taking a snapshot in ${this.browserName} browser`)
    }
    clearCookies() {
        console.log(`Clearing the cookies in ${this.browserName} browser`)
    }
    navigateBack() {
        console.log(`Navigating back in the ${this.browserName} browser`)
    }
}

class safari extends browser {

    readerMode() {
        console.log(`Enabling reader mode in ${this.browserName} browser`)
    }

    fullScreenMode() {
        console.log(`Enabling full screen mode in ${this.browserName} browser`)
    }

    closeBrowser() {
        console.log(`Closing the ${this.browserName} browser`)
    }
}

function testBrowser() {
    let obj1 = new chrome("chrome", 160)
    obj1.openURL()
    obj1.openIncognito()
    obj1.clearCache()
    obj1.closeBrowser()

    let obj2 = new edge("edge", 100)
    obj2.openURL()
    obj2.takeSnap()
    obj2.clearCookies()
    obj2.navigateBack()
    obj2.closeBrowser()

    let obj3 = new safari("safari", 15)
    obj3.openURL()
    obj3.readerMode()
    obj3.fullScreenMode()
    obj3.closeBrowser()
}

testBrowser()