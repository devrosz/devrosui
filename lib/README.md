# DevrosUI

DevrosUI is a React-component library which includes several re-usable components styled to my taste. It can be used to achieve consistency in the frontend of all your websites and to easily implement commonly used components by using the created user-interface without worrying about its implementations.

## Prerequisites
```@devrosui/react``` does not include the React bundle. Therefore, you need to have ```react``` and ```react-dom``` already installed in your project.
  
If you install ```@devrosui/react```, the following dependencies will be automatically installed as well:
- ```react-icons```
- ```motion```
- ```@fontsource/geist```

## Getting-started

#### Installation
```bash
npm install @devrosui/react
```

#### Usage

##### Import component styling
In your root ```.jsx``` or ```.tsx``` file:

```jsx
import "@devrosui/react/style.css"
```

##### Import components
```jsx
import { Calendar } from "@devrosui/react"
```

##### Theme compatibility
If you want the components to be compatible with your app's theme toggle,
then you have to follow our implementation of the theme toggle:

```jsx

// Toggle dark/light mode
function toggleTheme(): void {
    document.documentElement.classList.toggle("light")
}        
```
This implementation simply adds the class 'light' to the HTML document.

## Documentation and demos
https://devrosui.roshanbansie.nl

## About me
I am a Computer Science student that develops full-stack applications using primarily Next.js, React, CSS, Typescript, SQL and Express.js. I like the style of my websites to be modern-looking with a black/white theme and little accent colours. I created DevrosUI as a hobby-project to gain more experience in creating reuseable components and as an utility to create consistency across my products when it comes down to style.

## Feedback
Create an issue with an applicable tag if you find any bugs or if you want to request a feature

## Patch notes

### v1.1.0

Added the new component ```Panel```

### v1.1.1

#### Accordion
- added the possibility to use custom headers inside ```<Accordion.Header>```
- added ```minWidth``` and ```maxWidth``` params

#### Error
- renamed the ```Error``` component to ```ErrorMessage``` becaused it collided with the
JS native ```Error``` object

#### Tabs
- improved responsiveness on mobile

#### Button
- changed typing to allow multiple children

#### Breadcrumbs
- fixed routing when clicking on crumbs

### v1.1.2

#### Datepicker
- fixed layout bug where date input field was collapsed on Safari

### v1.1.3

#### Button
- applied center-aligned text

#### Accordion
- allowed JSX elements inside ```Accordion.Content```

#### Panel
- reduced padding

### v1.1.4

#### Dropdown
- added ```orientation``` and ```alignment``` params to control the position of the actions list

#### Accordion
- Fixed nested elements inside p-tag error

### v1.1.5

#### Dropdown
- added ```borderRadius``` param to ```<Dropdown.Header>```

### v1.1.6
- added descriptive names for icon-only buttons

### v2.1.6
- fixed issue where ```@devrosui/react``` typography styling overrode the typography of the consumer's app

### v2.1.7
- allowed user to pass their own key to ```<Accordion.Item>``` to prevent key-issues
when rendering ```<Accordion.Item>``` inside the ```.map``` method.

### v2.1.8
- allowed user to pass ```className``` prop to the ```<Button>``` component so the user can apply custom styling on top of the in-library styling.

### v2.1.9
- prevent the click animation on ```<Button>``` when the button is disabled.
- fixed bug in ```Calendar``` and ```Datepicker``` where some february months had an extra week which actually belongs to march of that year.
- added pointer cursors on ```Tabs```, ```Switch```, ```Select```, ```Dropdown```, ```Datepicker```, ```Calendar``` and ```Button```.

### v2.2.9
- added loading spinner component.
- added a loading bar component.

### v2.3.9
- added the ```<Toast>``` component.
- made ```onClick``` typing for ```<Button>``` less strict.
- fixed visual bugs on documentation site.
