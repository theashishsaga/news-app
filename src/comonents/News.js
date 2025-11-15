import React, { Component } from 'react'
import Newsitem from './Newsitem'
export class News extends Component {
  
    
  
  constructor() {
    super();
    console.log("helloe i am constrtuctor of news components")
    this.state = {
      articles:[],
      loading: false,
      page:1

    }
  }
    async componentDidMount(){
      console.log("cdm");
      let url="https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=a2eeda41f8f0470caec736a96d64f7b4 &page=1 pagesize=20";
      let data=await fetch(url);
      let parsedData=await data.json();
      console.log(parsedData);
      this.setState({articles:parsedData.articles ,totalResults:parsedData.totalResults })
    }
    handlePrevClick=async()=>{
      console.log("hello")

      let url=`https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=a2eeda41f8f0470caec736a96d64f7b4 &page=${this.state.page-1}pagesize=20`;
      let data=await fetch(url);
      let parsedData=await data.json();
      console.log(parsedData);
      this.setState({
        page:this.state.page-1,
        articles:parsedData.articles 
      })
    }
    handleNextClick=async()=>{
      console.log("hello next")
       
       if(this.state.page+1>Math.ceil(this.state.totalResults/20)){

       }else{
       let url=`https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=a2eeda41f8f0470caec736a96d64f7b4 &page=${this.state.page+1}&pagesize=20`;
      let data=await fetch(url);
      let parsedData=await data.json();
      console.log(parsedData);
      this.setState({
        page:this.state.page+1,
        articles:parsedData.articles 
      })
    }
    }
  
  render() {
    console.log("hello")
    return (
      <div className='container my-3'>
        <h1 className='text-center'>news of advanture which is latest</h1>
        

        <div className="row">
          {this.state.articles.map((element) => {
            return <div className="col-md-4" key={element.url}>
              <Newsitem  title={element.title} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url}/>

            </div>
          })}


        </div>
        <div className="container  d-flex justify-content-between">
          <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlePrevClick}>prev</button>
          <button type="button" className="btn btn-dark" onClick={this.handleNextClick}>next</button> 
        </div>
      </div>
    )
  }
}

export default News
