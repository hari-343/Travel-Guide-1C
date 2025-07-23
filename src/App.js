import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TravelGuide from './TravelGuide'
import './App.css'

class App extends Component {
  state = {
    isLoading: true,
    dataList: [],
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    const url = 'https://apis.ccbp.in/tg/packages'
    const options = {method: 'GET'}
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const formatData = data.packages.map(each => ({
        id: each.id,
        name: each.name,
        imageUrl: each.image_url,
        description: each.description,
      }))
      this.setState({
        isLoading: false,
        dataList: formatData,
      })
    }
  }

  loadingView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
    </div>
  )

  successView = () => {
    const {dataList} = this.state
    return (
      <ul className="package-list">
        {dataList.map(item => (
          <TravelGuide key={item.id} details={item} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <div className="app-container">
        <h1>Travel Guide</h1>
        {isLoading ? this.loadingView() : this.successView()}
      </div>
    )
  }
}

export default App
