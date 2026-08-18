import 'dotenv/config';
import { ChatOpenAI } from '@langchain/openai';
import { StateGraph, MessagesAnnotation } from '@langchain/langgraph';
import { z } from 'zod';
import { HumanMessage, AIMessage } from '@langchain/core/messages'; 

const agent = await AIagent();
const response = await agent.invoke({ messages: [new HumanMessage("What is the capital of France?")] });

async function AIagent(){
    const llm = new ChatOpenAI({
        model: 'gpt-4.1-mini',
    })
    
    // const GraphAnnotation = Annotation.Root({
    //     messages: Annotation({
    //         reducer: (x, y) => x.concat(y),//whatever is returned from each node will be concatenated into an array
    //         default: () => [],
    //     })
    // })
    
    // Each node has access to this state and each node can make changes to the state and this state has the answer after the graph completion.
    async function callAI(state) {
        console.log('Current State:', state);
        const response = await llm.invoke(state.messages)
        return {
            messages: [response],
        }
    }
    
    // async function runAfterCallAI(state){
    //     console.log('State after callAI:', state);
    //     return {
    //         messages: ['This is after callAI node.'],
    //     };
    // }
    
    //Define the workflow graph
    const workflow = new StateGraph(MessagesAnnotation)
        .addNode('callAI', callAI)
        // .addNode('afterCallAI', runAfterCallAI)    
        .addEdge('__start__', 'callAI')
        // .addEdge('callAI', 'afterCallAI')
        .addEdge('callAI', '__end__')
    
    const graph = workflow.compile()

    return graph;
}

// Execute the graph with an initial state
// async function runGraph() {
//     const userQuery = 'What is the capital of France?';
//     const updatedState = await graph.invoke({ messages: [new HumanMessage(userQuery)] })// Initial state
//     console.log('Final State:', updatedState);
// }
// runGraph();